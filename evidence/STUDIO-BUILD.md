# Studio skills build evidence

Date: 30 October 2026. Task: STUDIO-001. Scope: researched skills and reusable role bindings for the existing FAAI Labs workflow.

## Implemented and checked

- 12 existing-role profiles, 13 canonical SKILL.md packages and 7 service routes.
- Project-native Codex and Claude Code copies: 26 packages; SHA-256 manifest matches canonical sources. No allowed-tools, hooks or permission-changing metadata.
- `node --test tests/*.test.cjs`: 26 passed, 0 failed, including the existing 20 board/queue/bridge protocol tests and six studio contract tests.
- Bundled skill-creator quick_validate: all 13 packages valid.
- Installed isolated CrewAI 1.15.33: all 13 skills discovered; all 12 role bindings discovered/activated; real Agent skills-field validation passed. Metadata discovery leaves instructions unloaded; explicit activation loads them. Zero model calls.
- Independent dry-run review: evidence/STUDIO-SKILLS-REVIEW.md. Organic/paid capability leakage found during review was corrected and regression-tested.
- Router plans and packets are preparation only. No board mutation, queue dispatch, external write or model call is built into them.
- Frozen website repository remains clean at 850645359161c5224788c9a70bb4fd3e4bda6d8d. Existing hourly follow-up remains PAUSED. Existing bridge observed idle; queue code and permission gates unchanged.

## Exact external limits

1. Official `crewai create skill` returned: `Please sign up/login to CrewAI+ before using the CLI. Run 'crewai login' to sign up/login.` No authentication was bypassed. Local packages were authored directly and validated with the runtime. Registry scaffolding/publication requires the user's CrewAI+ login and relevant organization; it is not needed for the delivered local packages.
2. No authenticated client Instagram publishing/insights or Meta Marketing API connection was verified. Before live work, establish the actual client's account, selected API route/version, required scopes/access tier and authorized action/budget. Current insights scope/metric mapping remains a documented research gap. Drafting and offline planning are available.
3. Grok native skill-directory discovery is unverified. Use explicit role packets and actual read acknowledgments. Cloud checkout files are not automatically synchronized; the existing connector must fetch the current repository files. Neither runtime is a perpetual reasoning service.
4. Older inventory coverage tasks remain on the board. This skill build does not certify every historic conversation was recovered or every client integration exists.

## Adoption receipts

The published source revision and actual cloud/Alfred read acknowledgments will be recorded here after the handoff. Do not infer adoption from package creation alone.
