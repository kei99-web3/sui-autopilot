# Sui Autopilot

Policy-bound DeFAI agent for Sui Overflow 2026 / Agentic Web.

Sui Autopilot lets DAO and DeFi operators delegate a small treasury job to an AI agent. The agent completes the job only if it stays inside policy, records the execution as Sui-style objects and PTB commands, and stops unsafe cases as escalation objects.

DeepSurge project page:

```text
https://www.deepsurge.xyz/projects/4df8ffa9-993e-401e-b759-2eab409a6fb6
```

## For Judges: 90-Second Path

1. Open `demo/index.html`.
2. Look at the first proof panel: completed task, `AgentCapability`, PTB hash, `ExecutionReceipt`, and testnet digest.
3. Watch the 60-second demo video in `media/sui_autopilot_judge_video_60s.mp4` or through the DeepSurge submission link.
4. Run `npm test`, `npm run verify`, and `npm run check`.
5. Read `docs/JUDGING_REQUIREMENTS.md` for the submission requirement mapping.
6. Read `docs/SCOPE_AND_DEPLOYMENT.md` for what is real, what is simulated, and how the testnet proof should be interpreted.

The memory hook is:

> AI completed it. Sui proves it. Exceptions stop.

## What This MVP Proves

- AI can complete a bounded Sui treasury operation without per-step approval.
- Sui-style object IDs, versions, digests, capability objects, PTB plans, receipts, and escalation objects make agent actions inspectable.
- Unsafe cases stop instead of producing receipts.
- The project includes a real Sui testnet proof transaction.
- The final video shows the actual judge-facing demo screen with no AI voiceover, Mixkit BGM, and a clear Sui proof trail.
- The submission is honest about scope: local autonomous engine, Sui-style object model artifact, static demo, and one real Sui testnet transaction proof.

## Demo

Open the judge-facing HTML demo locally:

```text
demo/index.html
```

After GitHub Pages is enabled, the hosted demo path is:

```text
https://kei99-web3.github.io/sui-autopilot/demo/
```

The hosted video path is:

```text
https://kei99-web3.github.io/sui-autopilot/media/sui_autopilot_judge_video_60s.mp4
```

The demo highlights:

- The autonomous local agent run.
- The policy, capability, PTB, and receipt flow.
- The real Sui testnet proof digest.
- Over-limit and stale-object escalation paths.

## Real Sui Testnet Proof

- Network: Sui testnet
- Transaction digest: `5kdintsqTbYFX6PbEebpPrVrgfsEJGPnT9PuoDgi1H3J`
- Proof file: `proof/sui_testnet_proof.json`
- Action: split gas coin and transfer the proof object back to the same address
- Object effects: one gas object mutated, one proof coin object created
- Gas delta: `-1997880` MIST

No mainnet action was performed.

## Local Commands

Run the local agent tests:

```powershell
npm test
```

Verify the fixed demo fixture:

```powershell
npm run verify
```

Check the public-repo candidate bundle:

```powershell
npm run check
```

Run the Sui testnet proof runner only if you intentionally want to create a fresh testnet transaction:

```powershell
npm run testnet-proof
```

The testnet runner uses a local testnet-only wallet file ignored by git. Do not use it for mainnet.

## Repository Layout

```text
demo/
  index.html                         Judge-facing pitch/demo HTML
docs/
  DEMO_DAY_PLAN.md                   Shortlist/demo-day readiness notes
  JUDGING_REQUIREMENTS.md            Sui Overflow requirement mapping
  SCOPE_AND_DEPLOYMENT.md            Real-vs-simulated scope and deployment status
  submission_form_pack.md            Submission form copy
  submission_pack_draft.md           Submission overview
  judge_video_script_60s.md          60-second demo video script
  object_model.md                    Sui object model notes
  ptb_execution_flow.md              PTB execution flow
move/
  agentops_defai_ops.move            Move-like object model artifact
proof/
  sui_testnet_proof.json             Real Sui testnet proof
src/
  policy_bound_defai_agent.js        Local agent engine
  policy_bound_defai_agent.test.js   Local tests
  demo_fixture.json                  Fixed proof fixture
  verify_demo_fixture.js             Fixture verifier
  run_sui_testnet_proof.mjs          Sui testnet proof runner
  verify_public_candidate.js         Candidate bundle verifier
  policy_schema.json                 Policy schema
```

The broader parent-project planning pack stays outside this candidate repo. This bundle keeps only the files needed for local review, demo, and submission-oriented inspection.

## Scope

This is a working MVP and proof package, not a production app. It does not include production wallet onboarding, mainnet DeFi execution, OAuth, hosted infrastructure, or a production dashboard.

The project is submitted as a policy-bound autonomous-agent reference MVP. The intended next step after shortlisting is to replace the Move-like object artifact with a deployed Sui package that mints the same capability, receipt, and escalation objects on testnet or mainnet.
