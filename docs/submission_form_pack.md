# Submission Form Pack

Updated: 2026-06-17
Status: final local copy for DeepSurge submission, not submitted yet

## Project Title

Sui Autopilot: Policy-Bound DeFAI Agent

## Short Description

Sui Autopilot lets AI agents complete bounded treasury operations autonomously, while Sui objects and PTBs make every action limited, inspectable, and replayable.

## Long Description

Sui Autopilot is a local executable prototype for policy-bound autonomous agents on Sui. A user delegates limited authority once through an AgentCapability. Research, Risk, and Execution agents then complete one bounded treasury task: an idle 2M MIST local simulation rebalance. The successful path emits a PTB-style command plan, an ExecutionReceipt, and a replayable object history. Over-limit and stale-object paths stop as EscalationRequest objects.

The submission pack also includes a real Sui testnet proof transaction. The proof runner created a testnet PTB transaction, recorded the digest, changed Sui objects, and gas usage in `proof/sui_testnet_proof.json`.

The core idea is that AI autonomy needs state, authority, limits, and auditability. Sui's object model gives agents a native way to represent all four through object IDs, versions, digests, capability objects, shared coordination objects, PTB-style plans, receipts, and escalation objects.

## Judge Memory Hook

AI completed it. Sui proves it. Exceptions stop.

## Demo Video

Final video: linked from the DeepSurge submission as an unlisted/public video URL.

The final 60-second video uses the real judge-facing HTML demo screen, cursor/focus motion, Sui proof panels, and no AI voiceover. It includes Mixkit external BGM (`Cat Walk` by Arulo) plus subtle transition SFX. The video is fixed locally at 60.000 seconds, 1920x1080, 30fps, H.264 + AAC.

Video URL placeholder for the submission form:

`https://kei99-web3.github.io/sui-autopilot/media/sui_autopilot_judge_video_60s.mp4`

## Repository URL

Public GitHub URL placeholder:

`https://github.com/kei99-web3/sui-autopilot`

## Demo URL

Hosted demo URL placeholder:

`https://kei99-web3.github.io/sui-autopilot/demo/`

## Track Fit

This fits Agentic Web because the AI does not only explain what to do. It completes a bounded operation inside policy, coordinates multiple agents, and produces inspectable execution artifacts. Human review is reserved for exception handling and external approval gates.

## Sui-Native Elements

- `AgentCapability` for bounded delegation.
- Object ID/version/digest checks for state freshness.
- `SharedTaskBoard` and `RiskRegistry` for multi-agent coordination.
- PTB-style command plan for inspectable execution.
- `ExecutionReceipt` and `EscalationRequest` for replayable audit trails.

## Local Proof

- `src/policy_bound_defai_agent.js`
- `src/policy_bound_defai_agent.test.js`
- `src/demo_fixture.json`
- `src/verify_demo_fixture.js`
- `src/verify_public_candidate.js`
- `move/agentops_defai_ops.move`
- `demo/index.html`
- `docs/video_bgm_license_note.md`

## Sui Testnet Proof

- Network: Sui testnet
- Transaction digest: `5kdintsqTbYFX6PbEebpPrVrgfsEJGPnT9PuoDgi1H3J`
- Public proof file: `proof/sui_testnet_proof.json`
- Runner: `src/run_sui_testnet_proof.mjs`
- Action: split gas coin and transfer the proof object back to the same address
- Object effects: one gas object mutated, one proof coin object created
- Gas delta: `-1997880` MIST

## Demo Commands

```powershell
npm test
npm run verify
npm run check
```

## Approval Boundary

This pack is not submitted yet. The Sui testnet wallet/faucet/transaction proof was explicitly approved and completed. The final video is fixed locally. For final submission, create or paste the public GitHub repository URL, hosted demo URL, and unlisted/public video URL. OAuth, social posting, additional testnet transactions, and mainnet transactions are not required for this submission.
