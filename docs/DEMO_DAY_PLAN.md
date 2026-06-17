# Demo Day Plan

If shortlisted, the live demo should stay focused on the same proof story.

## Five-Minute Demo Flow

| Time | What to show | Message |
| --- | --- | --- |
| 0:00-0:30 | `demo/index.html` hero and proof panel | This is not a chatbot; the agent completed a bounded task. |
| 0:30-1:15 | `AgentCapability` and policy fields | The user delegates bounded authority once. |
| 1:15-2:00 | Agent timeline | Research, Risk, and Execution agents coordinate without per-step approval. |
| 2:00-2:45 | PTB-style plan and `ExecutionReceipt` | The successful action becomes inspectable and replayable. |
| 2:45-3:30 | Over-limit and stale-object scenarios | Unsafe paths stop as `EscalationRequest` objects. |
| 3:30-4:15 | Testnet digest and proof JSON | A real Sui testnet transaction proves the project can preserve digest-level evidence. |
| 4:15-5:00 | Roadmap | Deploy Move package for real capability, receipt, and escalation objects; integrate wallet onboarding only after safety review. |

## Likely Judge Questions

| Question | Short answer |
| --- | --- |
| Is this production-ready? | No. It is a working MVP and proof package, not a production wallet or DeFi app. |
| What is actually on Sui testnet? | A real proof transaction with digest, changed objects, and gas usage. |
| Are the DeFAI objects deployed as Move objects? | Not yet. The repo includes a Move-like object model and a local engine; deploying the package is the next step. |
| What makes it Sui-native? | Object ID/version/digest, capability objects, shared coordination state, PTB-style plans, receipt objects, and escalation objects. |
| Why not just use a chatbot? | The agent acts inside a bounded policy and creates audit artifacts; it does not only explain a recommendation. |

## Demo Rule

Keep the phrase visible and repeated:

> AI completed it. Sui proves it. Exceptions stop.

