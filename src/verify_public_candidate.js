#!/usr/bin/env node

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8").replace(/^\uFEFF/, "");
}

const requiredFiles = [
  "README.md",
  "PUBLIC_REPO_MANIFEST.md",
  "package.json",
  "demo/index.html",
  "docs/JUDGING_REQUIREMENTS.md",
  "docs/SCOPE_AND_DEPLOYMENT.md",
  "docs/DEMO_DAY_PLAN.md",
  "docs/submission_form_pack.md",
  "docs/submission_pack_draft.md",
  "docs/judge_video_script_60s.md",
  "docs/object_model.md",
  "docs/ptb_execution_flow.md",
  "move/agentops_defai_ops.move",
  "proof/sui_testnet_proof.json",
  "src/policy_bound_defai_agent.js",
  "src/policy_bound_defai_agent.test.js",
  "src/demo_fixture.json",
  "src/verify_demo_fixture.js",
  "src/run_sui_testnet_proof.mjs",
  "src/verify_public_candidate.js",
  "src/policy_schema.json",
];

for (const file of requiredFiles) {
  assert.ok(fs.existsSync(path.join(root, file)), `missing required file: ${file}`);
}

const textFiles = requiredFiles.filter((file) => !file.endsWith(".json") && file !== "src/verify_public_candidate.js");
const forbidden = [
  "C:\\\\Users",
  ["AI", "Workspace"].join("_"),
  "Desktop",
  "prototype/",
  "deliverables/",
  "docs/prd.md",
  "testnet_approval_package",
  "validate_submission_pack.js",
];

for (const file of textFiles) {
  const content = read(file);
  for (const token of forbidden) {
    assert.ok(!content.includes(token), `${file} contains parent-project token: ${token}`);
  }
}

const proof = JSON.parse(read("proof/sui_testnet_proof.json"));
assert.equal(proof.network, "sui-testnet");
assert.equal(proof.transaction.digest, "5kdintsqTbYFX6PbEebpPrVrgfsEJGPnT9PuoDgi1H3J");
assert.equal(proof.transaction.status, "success");
assert.ok(!Object.hasOwn(proof, "approvalText"), "proof should not expose approval text");
assert.ok(!Object.hasOwn(proof, "externalActionsApproved"), "proof should not expose approval workflow metadata");

const judging = read("docs/JUDGING_REQUIREMENTS.md");
assert.ok(judging.includes("Package ID"), "judging requirements should mention Package ID status");
assert.ok(judging.includes("Agentic Web"), "judging requirements should map Agentic Web fit");

const scope = read("docs/SCOPE_AND_DEPLOYMENT.md");
assert.ok(scope.includes("There is no deployed package ID"), "scope doc should make Package ID status explicit");
assert.ok(scope.includes("No mainnet action"), "scope doc should make mainnet boundary explicit");

console.log("verify_public_candidate.js: public repo candidate checks passed");
