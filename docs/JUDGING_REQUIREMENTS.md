# Sui Overflow Judging Requirement Mapping

Checked: 2026-06-17
Sources: DeepSurge event page and Sui Overflow 2026 Participant Handbook.

## Submission Fields

| Requirement | Status | Where to find it |
| --- | --- | --- |
| Project name | Ready | `docs/submission_form_pack.md` |
| Description | Ready | `docs/submission_form_pack.md` |
| Public GitHub repo | Ready to publish | This folder is the public repo candidate. |
| Demo video | Script ready | `docs/judge_video_script_60s.md` |
| Website/demo URL | Static demo ready | `demo/index.html` |
| Deployment | Testnet proof exists | `proof/sui_testnet_proof.json` |
| Package ID | Not yet deployed as a Move package | See `docs/SCOPE_AND_DEPLOYMENT.md`. |

## Core Track Fit

Agentic Web asks for AI-native agents and autonomous workflows that deeply leverage Sui primitives.

Sui Autopilot fits this by showing:

- Bounded delegated authority through `AgentCapability`.
- Autonomous Research, Risk, and Execution agents.
- State freshness checks through object ID, version, and digest.
- PTB-style command planning.
- `ExecutionReceipt` on success.
- `EscalationRequest` on unsafe or stale paths.
- A real Sui testnet digest proving the project can create a transaction with object effects.

## Judging Criteria Mapping

| Criterion | Response |
| --- | --- |
| Product and UX | The HTML demo opens with the completed autonomous run, not a marketing page. |
| Real-world application | DAO and DeFi operators need bounded automation for small treasury tasks without approving every ordinary step. |
| Technical implementation | Local engine, policy schema, fixture verifier, candidate checker, Move-like object model, PTB-style flow, and Sui testnet proof. |
| Presentation and vision | One-line memory hook: AI completed it. Sui proves it. Exceptions stop. |

## What Judges Should Verify

```powershell
npm test
npm run verify
npm run check
```

Expected results:

- `policy_bound_defai_agent.test.js: all local mock tests passed`
- `verify_demo_fixture.js: fixture matches local engine output`
- `verify_public_candidate.js: public repo candidate checks passed`

