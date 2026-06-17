#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SuiGrpcClient } from "@mysten/sui/grpc";
import { FaucetRateLimitError, requestSuiFromFaucetV2, getFaucetHost } from "@mysten/sui/faucet";
import { Ed25519Keypair } from "@mysten/sui/keypairs/ed25519";
import { Transaction } from "@mysten/sui/transactions";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const proofDir = fs.existsSync(path.join(projectRoot, "proof"))
  ? path.join(projectRoot, "proof")
  : path.join(projectRoot, "deliverables");
const proofPath = path.join(proofDir, "sui_testnet_proof.json");
const pendingPath = path.join(proofDir, "sui_testnet_proof_pending.json");
const localWalletPath = path.join(__dirname, ".sui_autopilot_testnet_wallet.json");

const client = new SuiGrpcClient({
  network: "testnet",
  baseUrl: "https://fullnode.testnet.sui.io:443",
});
const faucetHost = getFaucetHost("testnet");

function loadOrCreateLocalTestnetKeypair() {
  if (fs.existsSync(localWalletPath)) {
    const wallet = JSON.parse(fs.readFileSync(localWalletPath, "utf8"));
    return Ed25519Keypair.fromSecretKey(wallet.secretKey);
  }

  const created = new Ed25519Keypair();
  fs.writeFileSync(
    localWalletPath,
    `${JSON.stringify(
      {
        warning: "Testnet-only local key for Sui Autopilot proof retries. Do not commit or use on mainnet.",
        secretKey: created.getSecretKey(),
        createdAt: new Date().toISOString(),
      },
      null,
      2,
    )}\n`,
    "utf8",
  );
  return created;
}

const keypair = loadOrCreateLocalTestnetKeypair();
const address = keypair.getPublicKey().toSuiAddress();

async function waitForGas(owner, attempts = 30) {
  for (let i = 0; i < attempts; i += 1) {
    const coins = await client.listCoins({ owner, coinType: "0x2::sui::SUI" });
    if (coins.objects.length > 0) return coins.objects;
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  throw new Error("Timed out waiting for faucet gas coin");
}

async function listGasCoins(owner) {
  const coins = await client.listCoins({ owner, coinType: "0x2::sui::SUI" });
  return coins.objects;
}

async function requestFaucetWithRetry(
  recipient,
  attempts = Number.parseInt(process.env.SUI_FAUCET_ATTEMPTS ?? "3", 10),
) {
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await requestSuiFromFaucetV2({ host: faucetHost, recipient });
    } catch (error) {
      const isRateLimited = error instanceof FaucetRateLimitError;
      if (!isRateLimited || i === attempts - 1) throw error;
      const delayMs = 60_000;
      console.log(`faucet rate limited; retrying in ${delayMs / 1000}s (${i + 1}/${attempts - 1})...`);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

async function main() {
  console.log(`testnet address: ${address}`);
  console.log("checking existing testnet gas...");
  let faucet = null;
  let gasCoins = await listGasCoins(address);

  if (gasCoins.length === 0) {
    console.log("requesting testnet faucet funds...");
    try {
      faucet = await requestFaucetWithRetry(address);
    } catch (error) {
      if (!(error instanceof FaucetRateLimitError)) throw error;
      const pending = {
        project: "Sui Autopilot",
        network: "sui-testnet",
        status: "pending_no_testnet_gas_visible_or_faucet_rate_limit",
        gasCoinCountBeforeFaucetRetry: gasCoins.length,
        wallet: {
          type: "local Ed25519 testnet wallet",
          address,
          privateKeyStoredInGit: false,
          localKeyPath: localWalletPath,
        },
        nextStep:
          "Confirm this exact address was funded on Sui testnet, then retry `npm run testnet-proof`; or retry after the Sui testnet faucet rate limit clears.",
        blockedAt: new Date().toISOString(),
      };
      fs.writeFileSync(pendingPath, `${JSON.stringify(pending, null, 2)}\n`, "utf8");
      console.error(`faucet rate limit persisted; wrote pending proof state to ${pendingPath}`);
      throw error;
    }

    gasCoins = await waitForGas(address);
  } else {
    console.log(`found ${gasCoins.length} existing gas coin(s); skipping faucet request.`);
  }

  const tx = new Transaction();
  const [proofCoin] = tx.splitCoins(tx.gas, [tx.pure.u64(1_000_000)]);
  tx.transferObjects([proofCoin], address);

  console.log("executing one testnet PTB transaction...");
  const execution = await client.signAndExecuteTransaction({
    signer: keypair,
    transaction: tx,
    include: {
      balanceChanges: true,
      effects: true,
      events: true,
      transaction: true,
    },
  });

  const confirmed = await client.waitForTransaction({
    digest: execution.Transaction?.digest ?? execution.FailedTransaction?.digest,
    include: {
      balanceChanges: true,
      effects: true,
      events: true,
      transaction: true,
    },
  });
  const transactionResult = confirmed.Transaction ?? confirmed.FailedTransaction;
  const statusKind = confirmed.Transaction ? "success" : "failed";

  const proof = {
    project: "Sui Autopilot",
    purpose: "testnet proof that the MVP can create a real Sui transaction with object effects",
    network: "sui-testnet",
    externalActionsApproved: true,
    approvalText: "I approve Sui testnet wallet/faucet/deploy/transaction actions for the Sui Autopilot MVP.",
    wallet: {
      type: "ephemeral Ed25519 testnet wallet",
      address,
      privateKeyStoredInGit: false,
      privateKeyStoredLocallyForRetry: true,
      localKeyPathCommitted: false,
    },
    faucet: {
      host: faucetHost,
      response: faucet,
    },
    gasBeforeTransaction: gasCoins.map((coin) => ({
      coinObjectId: coin.coinObjectId,
      version: coin.version,
      digest: coin.digest,
      balance: coin.balance,
    })),
    transaction: {
      type: "PTB split gas coin and transfer proof object back to same address",
      digest: transactionResult.digest,
      status: statusKind,
      executionStatus: transactionResult.status,
      gasUsed: transactionResult.effects?.gasUsed,
      changedObjects: transactionResult.effects?.changedObjects ?? [],
      unchangedSharedObjects: transactionResult.effects?.unchangedSharedObjects ?? [],
      balanceChanges: transactionResult.balanceChanges ?? [],
      commandCount: transactionResult.transaction?.commands?.length ?? null,
    },
    note: "No mainnet action, DeepSurge registration, public repo, hosted URL, social post, or submission was performed.",
    createdAt: new Date().toISOString(),
  };

  fs.writeFileSync(proofPath, `${JSON.stringify(proof, null, 2)}\n`, "utf8");
  console.log(`wrote ${proofPath}`);
  console.log(`transaction digest: ${transactionResult.digest}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
