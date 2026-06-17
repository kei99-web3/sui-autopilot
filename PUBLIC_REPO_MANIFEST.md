# Public Repo Candidate Manifest

Status: public judging bundle candidate.

This folder is prepared as the minimal public repository bundle for Sui Autopilot. It is intentionally smaller than the private planning workspace and includes only files needed for judging.

## Include

- `README.md`
- `package.json`
- `demo/index.html`
- `src/policy_bound_defai_agent.js`
- `src/policy_bound_defai_agent.test.js`
- `src/demo_fixture.json`
- `src/verify_demo_fixture.js`
- `src/run_sui_testnet_proof.mjs`
- `src/policy_schema.json`
- `move/agentops_defai_ops.move`
- `proof/sui_testnet_proof.json`
- `media/sui_autopilot_logo.png`
- `media/sui_autopilot_judge_video_60s.mp4`
- `docs/JUDGING_REQUIREMENTS.md`
- `docs/SCOPE_AND_DEPLOYMENT.md`
- `docs/DEMO_DAY_PLAN.md`
- `docs/submission_form_pack.md`
- `docs/submission_pack_draft.md`
- `docs/judge_video_script_60s.md`
- `docs/video_bgm_license_note.md`
- `docs/object_model.md`
- `docs/ptb_execution_flow.md`

## Exclude

- Private project maps and planning internals.
- `node_modules/`.
- Package lock churn.
- Local testnet wallet files.
- Secrets, `.env`, OAuth credentials, private keys, or mnemonics.
- Hosted URL, social posting, DeepSurge submission artifacts.
- Local-only owner review HTML pages.

## Publication Check

Before publication, run `npm test`, `npm run verify`, and `npm run check`, then confirm no private planning files or local-only review pages are included.
