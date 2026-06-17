# Scope and Deployment Status

This document makes the project scope explicit so judges can separate real implementation, simulation, and future work.

## What Is Real

- Local policy-bound autonomous agent engine in `src/policy_bound_defai_agent.js`.
- Local tests covering in-policy execution, over-limit escalation, stale-object rejection, revoked-capability behavior, and fixture consistency.
- Sui-style object history, PTB-style plan, receipt store, and escalation store.
- Real Sui testnet transaction proof:
  - Digest: `5kdintsqTbYFX6PbEebpPrVrgfsEJGPnT9PuoDgi1H3J`
  - Proof file: `proof/sui_testnet_proof.json`
  - Effect: one gas object mutated and one proof coin object created.

## What Is Simulated

- The DeFAI rebalance itself is a local simulation task, not a mainnet DeFi trade.
- The `AgentCapability`, `ExecutionReceipt`, and `EscalationRequest` are represented in the local engine and Move-like object model, not yet minted by a deployed Move package.
- The PTB plan is inspectable and deterministic, but the current MVP does not sign a DeFAI execution PTB.

## Why This Still Matters

The core thesis is not "we ran a high-risk DeFi trade." The thesis is that Sui gives AI agents a native control plane for:

- authority,
- freshness,
- policy limits,
- shared coordination,
- execution plans,
- receipts,
- exception objects.

The current MVP proves the control-plane behavior locally and adds a real Sui testnet digest to show that the proof path is not only a mock.

## Package ID Status

There is no deployed package ID in this candidate bundle.

Reason: turning the Move-like artifact into a real deployed Sui package would require an additional testnet publish flow and a fresh transaction. That is feasible, but it changes the project risk profile close to the deadline because it can introduce Move/package/debugging work and requires new network actions.

Recommended submission wording:

> Deployment: Sui testnet proof transaction included. Package ID: N/A for this MVP; the Move-like object model is included in `move/agentops_defai_ops.move`, and the next implementation step is deploying those capability, receipt, and escalation objects as a Sui Move package.

## No Mainnet Action

No mainnet action, production wallet onboarding, OAuth, user funds, or live DeFi execution is included in this MVP.

