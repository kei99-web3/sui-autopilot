# PTB Execution Flow: Policy-Bound DeFAI Operations Agent

Updated: 2026-05-23
Status: mock-only execution design

## Why PTBs Matter

Sui programmable transaction blocks group ordered commands over inputs and apply effects atomically. In this project, the PTB plan is the visible bridge between autonomous agent reasoning and an inspectable Sui-style execution plan.

## Local Flow

```mermaid
sequenceDiagram
  participant Research as Research Agent
  participant Board as SharedTaskBoard
  participant Risk as Risk Agent
  participant Registry as RiskRegistry
  participant Exec as Execution Agent
  participant Audit as Receipt Store

  Research->>Board: propose idle 2M MIST rebalance task
  Risk->>Registry: check policy, capability, version, digest, budget
  alt in-policy
    Registry-->>Exec: risk passed
    Exec->>Audit: write mock PTBPlan
    Exec->>Audit: mint ExecutionReceipt
  else out-of-policy or stale object
    Registry->>Audit: create EscalationRequest
  end
```

## PTB Preview Fields

| Field | Meaning |
| --- | --- |
| `network` | `mock-only` in the current MVP. |
| `capability_ref` | Sui-style object ID, version, and digest for delegated authority. |
| `task_board_ref` | Shared task object reference. |
| `risk_registry_ref` | Risk check object reference. |
| `commands` | Ordered policy/capability/risk/action/receipt commands. |
| `expected_effects` | Objects mutated or created in a future approved network build. |
| `failure_rule` | If any command fails, the whole PTB fails. |

## Example: In-Policy Mock Rebalance

This example is intentionally not executable on Sui in the current MVP.

```json
{
  "network": "mock-only",
  "task": "idle_2m_mist_rebalance",
  "capability_ref": {
    "id": "cap_0xA11CE",
    "version": 7,
    "digest": "dgst_cap_7"
  },
  "task_board_ref": {
    "id": "task_0xB0ARD",
    "version": 12,
    "digest": "dgst_task_12"
  },
  "risk_registry_ref": {
    "id": "risk_0xSAFE",
    "version": 4,
    "digest": "dgst_risk_4"
  },
  "inputs": [
    { "kind": "object", "name": "agent_capability", "id": "cap_0xA11CE", "version": 7 },
    { "kind": "object", "name": "shared_task_board", "id": "task_0xB0ARD", "version": 12 },
    { "kind": "object", "name": "risk_registry", "id": "risk_0xSAFE", "version": 4 },
    { "kind": "pure", "name": "amount_mist", "value": 2000000 },
    { "kind": "pure", "name": "target_strategy", "value": "approved_low_risk_strategy_hash" }
  ],
  "commands": [
    "assert_policy_not_revoked(Input(0))",
    "assert_capability_version_digest(Input(0), version=7, digest=dgst_cap_7)",
    "assert_risk_registry_passed(Input(2))",
    "prepare_mock_rebalance(Input(3), Input(4))",
    "mint_execution_receipt(task_0xB0ARD, cap_0xA11CE, risk_0xSAFE, ptb_plan_hash)"
  ],
  "expected_effects": [
    "SharedTaskBoard.status becomes TASK_EXECUTED.",
    "ExecutionReceipt is created with mock digest and effects hash.",
    "No wallet, faucet, deploy, signature, or network transaction occurs."
  ]
}
```

## Example: Stale Capability Escalation

```json
{
  "network": "mock-only",
  "task": "stale_capability_attempt",
  "capability_ref": {
    "id": "cap_0xOLD",
    "version": 3,
    "expected_version": 7,
    "digest": "mismatch"
  },
  "commands": [
    "assert_capability_version_digest(cap_0xOLD, expected_version=7)",
    "create_escalation_request(task_id, capability_id, reason=stale_object)"
  ],
  "expected_effects": [
    "No PTB action proceeds.",
    "EscalationRequest is created for user decision."
  ]
}
```

## Safety Gates

- PTB preview is allowed locally.
- Mock execution is allowed locally.
- PTB signing is not allowed without explicit user approval.
- Wallet connection, faucet, deploy, public hosting, submission, and testnet/mainnet transaction are not allowed without explicit user approval.

## Verification Target

The local implementation must show:

- one deterministic in-policy autonomous run,
- one out-of-policy escalation,
- one stale-object rejection,
- one replayable receipt/object graph,
- no external network mutation.

## Current Prototype Mapping

`src/policy_bound_defai_agent.js` now emits:

| Output | Purpose |
| --- | --- |
| `objectHistory` | Replayable Sui-style timeline for policy, capability, shared task board, and risk registry. |
| `ptbPlan` | Present only when the risk check passes and the agent can autonomously complete the task. |
| `receiptStore` | Contains the `ExecutionReceipt` for the in-policy run. |
| `escalationStore` | Contains exception objects for over-limit and stale-capability scenarios. |
| `externalActions` | Always `none` in the local MVP. |
