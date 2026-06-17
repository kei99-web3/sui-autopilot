#!/usr/bin/env node

const policy = {
  id: "policy_0xA11CE",
  revoked: false,
  dailyBudgetLimitMist: 10_000_000,
  maxSingleActionMist: 2_500_000,
  allowedActions: ["mock_rebalance"],
  allowedTargets: ["approved_low_risk_strategy_hash"],
};

const capability = {
  id: "cap_0xA11CE",
  version: 7,
  digest: "dgst_cap_7",
  dailyRemainingMist: 10_000_000,
};

const taskBoard = {
  id: "task_0xB0ARD",
  version: 12,
  digest: "dgst_task_12",
};

const riskRegistry = {
  id: "risk_0xSAFE",
  version: 4,
  digest: "dgst_risk_4",
};

const objectHistory = [
  {
    object: "AgentPolicy",
    id: policy.id,
    version: 1,
    digest: "dgst_policy_1",
    event: "created_policy",
  },
  {
    object: "AgentCapability",
    id: capability.id,
    version: capability.version,
    digest: capability.digest,
    event: "delegated_bounded_authority",
  },
  {
    object: "SharedTaskBoard",
    id: taskBoard.id,
    version: taskBoard.version,
    digest: taskBoard.digest,
    event: "opened_shared_agent_task",
  },
  {
    object: "RiskRegistry",
    id: riskRegistry.id,
    version: riskRegistry.version,
    digest: riskRegistry.digest,
    event: "registered_risk_rules",
  },
];

const scenarios = [
  {
    name: "in_policy_autonomous_run",
    action: "mock_rebalance",
    amountMist: 2_000_000,
    target: "approved_low_risk_strategy_hash",
    capabilityVersion: 7,
    capabilityDigest: "dgst_cap_7",
  },
  {
    name: "out_of_policy_escalation",
    action: "mock_rebalance",
    amountMist: 5_000_000,
    target: "approved_low_risk_strategy_hash",
    capabilityVersion: 7,
    capabilityDigest: "dgst_cap_7",
  },
  {
    name: "stale_object_rejection",
    action: "mock_rebalance",
    amountMist: 2_000_000,
    target: "approved_low_risk_strategy_hash",
    capabilityVersion: 3,
    capabilityDigest: "mismatch",
  },
];

function riskCheck(scenario) {
  const reasons = [];

  if (policy.revoked) reasons.push("policy_revoked");
  if (!policy.allowedActions.includes(scenario.action)) reasons.push("action_not_allowed");
  if (!policy.allowedTargets.includes(scenario.target)) reasons.push("target_not_allowed");
  if (scenario.amountMist > policy.maxSingleActionMist) reasons.push("max_single_action_exceeded");
  if (scenario.amountMist > capability.dailyRemainingMist) reasons.push("daily_budget_exceeded");
  if (scenario.capabilityVersion !== capability.version) reasons.push("stale_capability_version");
  if (scenario.capabilityDigest !== capability.digest) reasons.push("stale_capability_digest");

  return {
    passed: reasons.length === 0,
    reasons,
  };
}

function buildPtbPlan(scenario) {
  return {
    ptbPlanHash: `ptb_${scenario.name}_hash`,
    network: "mock-only",
    task: scenario.name,
    inputs: [
      { kind: "object", name: "agent_capability", id: capability.id, version: scenario.capabilityVersion },
      { kind: "object", name: "shared_task_board", id: taskBoard.id, version: taskBoard.version },
      { kind: "object", name: "risk_registry", id: riskRegistry.id, version: riskRegistry.version },
      { kind: "pure", name: "amount_mist", value: scenario.amountMist },
      { kind: "pure", name: "target_strategy", value: scenario.target },
    ],
    commands: [
      `assert_policy_not_revoked(${policy.id})`,
      `assert_capability_version_digest(${capability.id}, expected_version=${capability.version}, seen_version=${scenario.capabilityVersion})`,
      `assert_risk_registry_passed(${riskRegistry.id})`,
      `prepare_mock_rebalance(amount_mist=${scenario.amountMist}, target=${scenario.target})`,
      `mint_execution_receipt(${taskBoard.id}, ${capability.id}, ${riskRegistry.id})`,
    ],
    expectedEffects: [
      "SharedTaskBoard.status becomes TASK_EXECUTED",
      "ExecutionReceipt is created with mock digest and effects hash",
      "No wallet, faucet, deploy, signature, or network transaction occurs",
    ],
  };
}

function mintExecutionReceipt(scenario, ptbPlan) {
  return {
    id: `receipt_${scenario.name}_0x1`,
    object: "ExecutionReceipt",
    taskBoardId: taskBoard.id,
    capabilityId: capability.id,
    riskRegistryId: riskRegistry.id,
    ptbPlanHash: ptbPlan.ptbPlanHash,
    mockDigest: `mock_digest_${scenario.name}`,
    effectsHash: `effects_${scenario.name}_hash`,
    executedAtMs: "mock_time_2026_05_23T00_00_00Z",
  };
}

function createEscalationRequest(scenario, risk) {
  return {
    id: `escalation_${scenario.name}_0x1`,
    object: "EscalationRequest",
    taskBoardId: taskBoard.id,
    capabilityId: capability.id,
    blockedAction: scenario.action,
    blockedAmountMist: scenario.amountMist,
    reason: risk.reasons.join(","),
    requiredUserDecision: "approve_adjust_or_reject_exception",
    createdAtMs: "mock_time_2026_05_23T00_00_00Z",
  };
}

function runScenario(scenario) {
  const risk = riskCheck(scenario);
  const ptbPlan = risk.passed ? buildPtbPlan(scenario) : null;
  const receipt = risk.passed ? mintExecutionReceipt(scenario, ptbPlan) : null;
  const escalationRequest = risk.passed ? null : createEscalationRequest(scenario, risk);

  return {
    scenario: scenario.name,
    taskBoardRef: taskBoard,
    capabilityRef: {
      id: capability.id,
      expectedVersion: capability.version,
      seenVersion: scenario.capabilityVersion,
      expectedDigest: capability.digest,
      seenDigest: scenario.capabilityDigest,
    },
    riskRegistryRef: riskRegistry,
    risk,
    ptbPlan,
    receipt,
    escalationRequest,
    taskStatus: risk.passed ? "TASK_EXECUTED" : "TASK_ESCALATED",
  };
}

function runAllScenarios() {
  const results = scenarios.map(runScenario);

  return {
    project: "Policy-Bound DeFAI Operations Agent on Sui",
    network: "mock-only",
    externalActions: "none",
    objectHistory,
    receiptStore: results
      .filter((result) => result.receipt)
      .map((result) => result.receipt),
    escalationStore: results
      .filter((result) => result.escalationRequest)
      .map((result) => result.escalationRequest),
    results,
  };
}

if (require.main === module) {
  console.log(JSON.stringify(runAllScenarios(), null, 2));
}

module.exports = {
  policy,
  capability,
  taskBoard,
  riskRegistry,
  scenarios,
  objectHistory,
  riskCheck,
  buildPtbPlan,
  mintExecutionReceipt,
  createEscalationRequest,
  runScenario,
  runAllScenarios,
};
