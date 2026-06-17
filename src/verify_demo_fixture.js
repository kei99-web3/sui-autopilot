#!/usr/bin/env node

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { runAllScenarios } = require("./policy_bound_defai_agent");

const fixturePath = path.join(__dirname, "demo_fixture.json");
const fixture = JSON.parse(fs.readFileSync(fixturePath, "utf8"));
const current = runAllScenarios();

assert.deepEqual(fixture, current);
assert.equal(fixture.externalActions, "none");
assert.equal(fixture.receiptStore.length, 1);
assert.equal(fixture.escalationStore.length, 2);
assert.equal(fixture.results[0].ptbPlan.commands.length, 5);
assert.equal(fixture.results[0].receipt.object, "ExecutionReceipt");
assert.equal(fixture.results[1].escalationRequest.object, "EscalationRequest");
assert.equal(fixture.results[2].risk.reasons.includes("stale_capability_digest"), true);

console.log("verify_demo_fixture.js: fixture matches local engine output");
