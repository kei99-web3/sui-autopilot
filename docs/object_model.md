# Sui Object Model: Policy-Bound DeFAI Operations Agent

Updated: 2026-05-21
Status: local design draft, not deployed

## Canonical Model

The canonical model is no longer an approval-first workflow. It is a bounded-autonomy workflow:

```mermaid
flowchart LR
  AgentPolicy --> AgentCapability
  AgentCapability --> SharedTaskBoard
  SharedTaskBoard --> RiskRegistry
  RiskRegistry --> PTBPlan
  PTBPlan --> ExecutionReceipt
  RiskRegistry --> EscalationRequest
  AgentPolicy --> Revocation
  Revocation -. blocks .-> AgentCapability
```

Success path:

`AgentPolicy -> AgentCapability -> SharedTaskBoard -> RiskRegistry -> PTBPlan -> ExecutionReceipt`

Exception path:

`AgentPolicy -> AgentCapability -> SharedTaskBoard -> RiskRegistry -> EscalationRequest`

## Design Principles

- The user delegates bounded authority once.
- Agents act autonomously only inside the delegated policy.
- Object ID, version, and digest are first-class proof fields.
- Shared objects model multi-agent coordination.
- PTB plans show the ordered command path before any future signature.
- Escalation is for exceptions, not the default path.

## Minimal Move-Like Structures

```move
module agentops::defai_ops {
    use sui::object::{UID, ID};

    const TASK_OPEN: u8 = 0;
    const TASK_RISK_PASSED: u8 = 1;
    const TASK_EXECUTED: u8 = 2;
    const TASK_ESCALATED: u8 = 3;
    const TASK_REVOKED: u8 = 4;

    public struct AgentPolicy has key, store {
        id: UID,
        owner: address,
        agent_name: vector<u8>,
        allowed_actions_hash: vector<u8>,
        daily_budget_limit_mist: u64,
        max_single_action_mist: u64,
        allowed_target_hash: vector<u8>,
        expires_at_ms: u64,
        revoked: bool,
    }

    public struct AgentCapability has key, store {
        id: UID,
        policy_id: ID,
        holder: address,
        capability_scope_hash: vector<u8>,
        daily_remaining_mist: u64,
        object_version_seen: u64,
        object_digest_seen: vector<u8>,
        valid_until_ms: u64,
    }

    public struct SharedTaskBoard has key, store {
        id: UID,
        policy_id: ID,
        task_hash: vector<u8>,
        proposed_action_hash: vector<u8>,
        assigned_agent_hash: vector<u8>,
        status: u8,
        updated_at_ms: u64,
    }

    public struct RiskRegistry has key, store {
        id: UID,
        task_board_id: ID,
        capability_id: ID,
        checked_policy_version: u64,
        checked_policy_digest: vector<u8>,
        risk_result: u8,
        reason_hash: vector<u8>,
        checked_at_ms: u64,
    }

    public struct ExecutionReceipt has key, store {
        id: UID,
        task_board_id: ID,
        capability_id: ID,
        risk_registry_id: ID,
        ptb_plan_hash: vector<u8>,
        mock_digest: vector<u8>,
        effects_hash: vector<u8>,
        executed_at_ms: u64,
    }

    public struct EscalationRequest has key, store {
        id: UID,
        task_board_id: ID,
        capability_id: ID,
        blocked_action_hash: vector<u8>,
        reason_hash: vector<u8>,
        required_user_decision_hash: vector<u8>,
        created_at_ms: u64,
    }

    public struct Revocation has key, store {
        id: UID,
        policy_id: ID,
        revoked_by: address,
        reason_hash: vector<u8>,
        revoked_at_ms: u64,
    }
}
```

## Ownership Model

| Object | Proposed owner | Rationale |
| --- | --- | --- |
| `AgentPolicy` | User/admin address-owned | The user owns the rule set. |
| `AgentCapability` | User-owned or delegated to an agent service account in future approved builds | Bounded autonomy is represented by an explicit capability. |
| `SharedTaskBoard` | Shared object | Research, Risk, and Execution agents coordinate through one task state. |
| `RiskRegistry` | Shared object | Risk checks are visible and reusable by downstream execution. |
| `ExecutionReceipt` | User-owned or shared audit registry | Records that an in-policy mock run completed. |
| `EscalationRequest` | User-owned or shared registry | Exception path requiring human decision. |
| `Revocation` | Policy owner | Cancels delegated authority. |

## Validation Rules

- No in-policy execution if `AgentPolicy.revoked == true`.
- No in-policy execution if `AgentCapability.object_version_seen` or digest is stale.
- No in-policy execution over `max_single_action_mist` or `daily_remaining_mist`.
- No in-policy execution for an action outside `allowed_actions_hash`.
- Exception cases create `EscalationRequest`, not `ExecutionReceipt`.
- Wallet, faucet, deploy, public URL, submission, or testnet/mainnet transaction remain approval-gated.
