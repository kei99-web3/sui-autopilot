module agentops::defai_ops {
    // Local design artifact only. This file is not compiled, deployed, or submitted.
    // It mirrors the MVP object model so judges can see the intended Sui shape.

    use sui::object::{UID, ID};

    const TASK_OPEN: u8 = 0;
    const TASK_EXECUTED: u8 = 2;
    const TASK_ESCALATED: u8 = 3;

    public struct AgentPolicy has key, store {
        id: UID,
        owner: address,
        allowed_actions_hash: vector<u8>,
        daily_budget_limit_mist: u64,
        max_single_action_mist: u64,
        allowed_target_hash: vector<u8>,
        revoked: bool,
    }

    public struct AgentCapability has key, store {
        id: UID,
        policy_id: ID,
        holder: address,
        daily_remaining_mist: u64,
        object_version_seen: u64,
        object_digest_seen: vector<u8>,
    }

    public struct SharedTaskBoard has key, store {
        id: UID,
        policy_id: ID,
        proposed_action_hash: vector<u8>,
        assigned_agent_hash: vector<u8>,
        status: u8,
    }

    public struct RiskRegistry has key, store {
        id: UID,
        task_board_id: ID,
        capability_id: ID,
        checked_policy_version: u64,
        checked_policy_digest: vector<u8>,
        risk_result: u8,
        reason_hash: vector<u8>,
    }

    public struct ExecutionReceipt has key, store {
        id: UID,
        task_board_id: ID,
        capability_id: ID,
        risk_registry_id: ID,
        ptb_plan_hash: vector<u8>,
        mock_digest: vector<u8>,
        effects_hash: vector<u8>,
    }

    public struct EscalationRequest has key, store {
        id: UID,
        task_board_id: ID,
        capability_id: ID,
        blocked_action_hash: vector<u8>,
        reason_hash: vector<u8>,
        required_user_decision_hash: vector<u8>,
    }
}
