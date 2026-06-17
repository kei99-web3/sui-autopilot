#!/usr/bin/env node

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {
  runAllScenarios,
  policy,
  riskCheck,
  scenarios,
} = require("./policy_bound_defai_agent");

const output = runAllScenarios();
const byName = Object.fromEntries(output.results.map((result) => [result.scenario, result]));

assert.equal(output.project, "Policy-Bound DeFAI Operations Agent on Sui");
assert.equal(output.network, "mock-only");
assert.equal(output.externalActions, "none");
assert.equal(output.results.length, 3);
assert.equal(output.objectHistory.length, 4);
assert.equal(output.receiptStore.length, 1);
assert.equal(output.escalationStore.length, 2);

const schema = JSON.parse(fs.readFileSync(path.join(__dirname, "policy_schema.json"), "utf8"));
for (const requiredKey of schema.required) {
  assert.ok(Object.hasOwn(policy, requiredKey), `policy missing required key: ${requiredKey}`);
}
assert.deepEqual(Object.keys(policy).sort(), schema.required.sort());

assert.equal(byName.in_policy_autonomous_run.risk.passed, true);
assert.equal(byName.in_policy_autonomous_run.taskStatus, "TASK_EXECUTED");
assert.equal(byName.in_policy_autonomous_run.receipt.object, "ExecutionReceipt");
assert.equal(byName.in_policy_autonomous_run.ptbPlan.network, "mock-only");
assert.equal(byName.in_policy_autonomous_run.ptbPlan.commands.length, 5);
assert.equal(byName.in_policy_autonomous_run.ptbPlan.commands[0], "assert_policy_not_revoked(policy_0xA11CE)");
assert.equal(byName.in_policy_autonomous_run.ptbPlan.commands[4], "mint_execution_receipt(task_0xB0ARD, cap_0xA11CE, risk_0xSAFE)");
assert.deepEqual(byName.in_policy_autonomous_run.ptbPlan.expectedEffects, [
  "SharedTaskBoard.status becomes TASK_EXECUTED",
  "ExecutionReceipt is created with mock digest and effects hash",
  "No wallet, faucet, deploy, signature, or network transaction occurs",
]);

assert.equal(byName.out_of_policy_escalation.risk.passed, false);
assert.deepEqual(byName.out_of_policy_escalation.risk.reasons, ["max_single_action_exceeded"]);
assert.equal(byName.out_of_policy_escalation.taskStatus, "TASK_ESCALATED");
assert.equal(byName.out_of_policy_escalation.ptbPlan, null);
assert.equal(byName.out_of_policy_escalation.receipt, null);
assert.equal(byName.out_of_policy_escalation.escalationRequest.object, "EscalationRequest");

assert.equal(byName.stale_object_rejection.risk.passed, false);
assert.deepEqual(byName.stale_object_rejection.risk.reasons, [
  "stale_capability_version",
  "stale_capability_digest",
]);
assert.equal(byName.stale_object_rejection.escalationRequest.requiredUserDecision, "approve_adjust_or_reject_exception");
assert.equal(output.receiptStore[0].ptbPlanHash, byName.in_policy_autonomous_run.ptbPlan.ptbPlanHash);
assert.deepEqual(output.escalationStore.map((item) => item.reason), [
  "max_single_action_exceeded",
  "stale_capability_version,stale_capability_digest",
]);

const unknownAction = riskCheck({
  ...scenarios[0],
  action: "unknown_action",
});
assert.deepEqual(unknownAction.reasons, ["action_not_allowed"]);

console.log("policy_bound_defai_agent.test.js: all local mock tests passed");
