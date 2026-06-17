# Submission Pack Draft

Updated: 2026-05-23
Status: local draft only, not submitted

## Project Name

Sui Autopilot: Policy-Bound DeFAI Agent

## One-Liner

Sui Autopilot lets AI agents complete bounded treasury operations autonomously, while Sui objects and PTBs make every action limited, inspectable, and replayable.

## Demo Story

The user delegates an `AgentCapability` once. The agent then handles a single local simulation task: idle 2M MIST treasury/portfolio rebalance.

The first screen of the HTML demo should show the completed autonomous run before deeper explanation:

- `Outcome`: in-policy Sui treasury task executed
- `Receipt`: `receipt_in_policy_autonomous_run_0x1`
- `PTB hash`: `ptb_in_policy_autonomous_run_hash`
- `Capability`: `cap_0xA11CE / version 7 / dgst_cap_7`
- `External action`: none

If the task is inside policy, the local engine emits:

- a PTB-style command plan,
- an `ExecutionReceipt`,
- a receipt store entry,
- a Sui-style object history.

If the task is outside policy or stale, it emits:

- an `EscalationRequest`,
- no PTB plan,
- no receipt.

## What Is Agentic

The human does not approve each ordinary step. Research, Risk, and Execution agents complete the in-policy task autonomously. Human review is only for exception handling and external approval gates.

## What Is Sui-Native

- Object ID/version/digest checks prevent stale execution.
- Owned capability objects express bounded delegation.
- Shared task board and risk registry model multi-agent coordination.
- PTB-style command lists make execution inspectable before any future signature.
- Receipts and escalation objects create a replayable audit graph.

Core positioning:

AI autonomy needs state, authority, limits, and auditability. Sui's object model gives agents a native way to represent all four.

## Current Proof

Run locally:

```powershell
npm test
```

Expected:

```text
policy_bound_defai_agent.test.js: all local mock tests passed
```

The fixed demo evidence is stored at:

```text
src/demo_fixture.json
```

Verify it against the current engine:

```powershell
npm run verify
```

Real Sui testnet proof:

```text
digest: 5kdintsqTbYFX6PbEebpPrVrgfsEJGPnT9PuoDgi1H3J
network: sui-testnet
proof: proof/sui_testnet_proof.json
runner: src/run_sui_testnet_proof.mjs
effect: one gas object mutated, one proof coin object created
gas delta: -1997880 MIST
```

Additional local artifacts:

- `docs/JUDGING_REQUIREMENTS.md`
- `docs/SCOPE_AND_DEPLOYMENT.md`
- `docs/DEMO_DAY_PLAN.md`
- `move/agentops_defai_ops.move`
- `demo/index.html`
- `docs/submission_form_pack.md`
- `docs/object_model.md`
- `docs/ptb_execution_flow.md`

- `proof/sui_testnet_proof.json`

## Operational Boundary

The Sui testnet wallet/faucet/transaction proof was completed for this MVP. The project does not include OAuth, social posting, mainnet transactions, production wallet onboarding, or live user-fund operations.

The larger parent-project planning and review pack remains outside this repo candidate. This bundle is intentionally narrowed to the files needed for local inspection and a future publish decision.
