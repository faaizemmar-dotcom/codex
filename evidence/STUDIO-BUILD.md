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

Source implementation: 3f0eba1; cross-platform hash attributes: bee2924f7bb19ef6ae1e98c652aa7f7ee28a4337, pushed to the existing private main branch. Subsequent evidence/board commits do not change that skill version.

At 10:14 IST the existing Main Cloud Coordinator acknowledged fetching all six requested files through its GitHub connector at bee2924f7bb19ef6ae1e98c652aa7f7ee28a4337: STUDIO.md, the agents/services/capabilities manifests and the orchestration/business-discovery SKILL.md files. It explicitly adopted faai-studio-orchestration v1.0.0 and faai-business-discovery v1.0.0 for future assigned studio-head work, preserving ownership and all gates. It correctly labelled local test results as reported rather than rerun in cloud. Screenshot: studio-cloud-adoption.png. Canonical chat: https://chatgpt.com/local/01a18af6-788b-72b2-a76c-2e1d17c6505e.

Alfred received the same versioned source/queue/website handoff at 10:14:48 IST and was observed routing an internal instruction-only message to seven existing bots at 10:15:36. Read/save and downstream adoption receipts are recorded separately below when available; delivery alone is not completion.

At 10:16:13 IST Alfred confirmed reading STUDIO.md, BRIDGE.md, agents.json and both assigned v1.0.0 skills, adopting them for delivery-ops and saving source paths/commit, role map, cloud coordinator link and frozen website baseline in durable memory. He read the live SETUP-003 board result and corrected his older unverified-cloud note. services.json/capabilities.json were initially truncated, so a bounded reread was requested. Eight internal messages were delivered; at that instant downstream adoption was pending. Engineering Lead's subsequent visible conversation preview explicitly confirms reading the five assigned engineering/orchestration/quality guides at bee2924.

Alfred identified the old Paid Media bot as retired and merged into social media manager. The paid-media role now points to that existing successor; no bot was created. Other agents may lack direct Acer file access, so Alfred is instructed to deliver exact role-scoped skill text through existing internal messages, with source/version receipts, rather than change gates or claim shared native discovery.

Owner correction source: 3e450a13fcc731f203e6b2fe25451cd659b22d46. At 10:18 IST the cloud coordinator read the corrected manifest and explicitly acknowledged social media manager as owner of both instagram-lead and paid-media, with separate scopes/access/authorization. Proof: studio-cloud-owner-confirmed.png. Alfred also confirmed full bounded reads of services.json (7 routes) and capabilities.json (17 tool entries), saved the correction and delivered a separate paid-role addendum.

Handoff recovery finding: Alfred's 10:18:57 report said no downstream blockers had arrived. Direct inspection of CRM Operations Manager's 10:16:54 chat showed a concrete Windows-path access blocker. The head corrected the stale aggregate report, and Alfred acknowledged missing that receipt, inspected actual exchanges and started relaying canonical text. CRM's subsequent visible reply preview states it read and adopted the two skills. This is evidence for using actual recipient receipts rather than treating a sent path or a coordinator summary as adoption.

## Reconciled recipient matrix

| Recipient | Evidence and adopted scope |
|---|---|
| Main Cloud Coordinator | Direct connector-read acknowledgment at 10:14; owner correction acknowledged at 10:18; studio-head skills |
| Alfred | Direct read/save acknowledgment at 10:16; full manifests and correction read at 10:18; delivery-ops skills |
| Engineering Lead | Visible direct conversation reply confirms reading five engineering/orchestration/quality skills from bee2924; skill bodies unchanged in 3e450a1 |
| Client Support | Alfred's actual-receipt report confirms all three assigned skills read/adopted at bee2924; unchanged bodies |
| CRM Operations Manager | Direct conversation preview and Alfred's reconciled receipt confirm both growth-analyst skills adopted from relayed text at 3e450a1 |
| Sales & Proposals | Alfred's reconciled 10:23:43 report confirms three relayed business-analyst skills read/adopted at 3e450a1 |
| Research & Market Intel | Alfred's reconciled 10:23:43 report confirms three relayed support-role skills read/adopted at 3e450a1 |
| QA | Head directly opened QA–Alfred bot exchange: 10:21:42 READ+ADOPTED quality-lead 3e450a1 v1.0.0, both skills |
| figma bro | Head directly opened figma bro–Alfred bot exchange: 10:21:55 READ+ADOPTED creative-director 3e450a1 v1.0.0, both skills |
| social media manager | Head directly opened social media manager–Alfred bot exchange: 10:23:37 READ+ADOPTED instagram-lead + paid-media 3e450a1 v1.0.0, all six skills |

Alfred's 10:23:43 table still marked the last three replies pending even though they existed inside their bot exchanges. The head inspected those exchanges directly and supplied the exact receipts to reconcile his memory. The relay text visible in QA, creative and social exchanges matched the respective canonical skill instructions. Recipient adoption is an acknowledgment of instructions, not proof of future task performance or native Grok skill discovery.

Permission boundaries remain: QA explicitly reported `Path is outside the allowed local-exec root` for the control directory. That gate was not changed. Relayed instruction text resolved the reading task without granting local execution. Research still cannot read the live board and CRM has not verified board access: they provide task/evidence updates to ChatGPT/Alfred, who owns synchronized board writes, rather than claim local drafts are authoritative. Social media manager explicitly confirms it has no verified Instagram/Meta API connector and keeps campaigns stopped. Its reported browser session is not treated as verified API access or authorization for a new action.

The source progression is intentional: bee2924 is the initial package/hash build; 3e450a1 supersedes it for role ownership only, while all 13 skill bodies remain v1.0.0. Later documentation/evidence commits preserve that source reference.

Final Alfred reconciliation arrived at 10:25:06 IST: he explicitly marked all ten receiving agents/coordinators read/adopted, including Engineering Lead's five skills and BRIDGE.md. He also confirmed the unchanged skill bodies across the two source commits to recipients who asked. The remaining restrictions concern direct file/API/board access, not missing skill instruction delivery. No permission expansion is needed for the delivered mediated workflow. His in-message 'as of 10:26' is a self-reported time; the UI receipt timestamp is 10:25:06.
