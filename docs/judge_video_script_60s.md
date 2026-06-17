# 60-Second Judge Video Script

Updated: 2026-06-17
Status: draft, local-only

## Goal

Make the Agentic Web story obvious in one minute:

An AI agent autonomously completes a bounded DeFAI operations task on a Sui-style object model, while Sui object state and PTB-style planning make the action inspectable and safe.

## Shot List

| Time | Visual | Narration |
| --- | --- | --- |
| 0-6s | English submission hero: `Sui Autopilot` plus run console | "This is Sui Autopilot. It is not a chatbot." |
| 6-15s | Hero flow: delegated, checked, completed, protected | "It lets DAO and DeFi operators delegate a small treasury job to an AI agent." |
| 15-27s | `60-second MVP demo` proof panel: capability, PTB hash, receipt | "The user grants bounded authority once. The agent checks policy, object version, and digest before it acts." |
| 27-38s | Timeline: delegate once, agents act, plan and receipt | "Research, risk, and execution agents complete the in-policy task without another user click." |
| 38-49s | Real Sui testnet proof digest: `5kdintsqTbYFX6PbEebpPrVrgfsEJGPnT9PuoDgi1H3J` | "We also executed a real Sui testnet transaction and captured the digest, changed objects, and gas usage." |
| 49-56s | `Exceptions stop` / EscalationRequest area | "If the amount is over limit, or object state is stale, the agent stops and creates an EscalationRequest." |
| 56-60s | `Three things judges should remember` | "AI completed it. Sui proves it. Exceptions stop." |

## Evidence To Show

- `AgentCapability` object ID, version, and digest.
- `Sui Autopilot` hero and `60-second MVP demo` panel at the top of the English submission HTML.
- `SharedTaskBoard` and `RiskRegistry`.
- PTB command list.
- `ExecutionReceipt` for the successful in-policy run.
- Real Sui testnet proof digest: `5kdintsqTbYFX6PbEebpPrVrgfsEJGPnT9PuoDgi1H3J`.
- `proof/sui_testnet_proof.json` showing changed objects and gas usage.
- `EscalationRequest` for over-limit and stale-object cases.
- Local test output: `policy_bound_defai_agent.test.js: all local mock tests passed`.

## Approval Boundary

Recording a local video is allowed. Posting it, hosting it, attaching it to a public submission, or sending it externally requires explicit user approval.
