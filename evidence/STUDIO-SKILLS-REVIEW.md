# Independent studio skills review

Reviewed 30 October 2026 by the delegated research/review agent. This review read `studio.cjs`, `studio/*.json`, all thirteen canonical `skills/*/SKILL.md`, `tests/studio.test.cjs`, and the supporting native-sync/CrewAI binding files. No implementation, board, queue, permissions, website or external service was changed. Only this review record was written during review.

## Result

The implementation is accepted as a local planning and instruction-packaging layer after the service-specific capability fix was independently rechecked. It is not an autonomous integration or proof of live Grok/Meta execution. The code and skill text correctly maintain that distinction. No automatic external writes, process launching, model calls or permission widening were found in `studio.cjs`.

Existing skill packages cover business discovery, app/web implementation, API/webhook reliability, AI evaluation, Grok creative direction, organic Instagram, publishing, inbound community support, paid growth, measurement, independent QA and client continuity. These are useful procedures with concrete outputs, rather than role names alone. Grok retains aesthetic ownership; Codex/Claude implementation does not silently substitute its own design decisions.

## Finding corrected and independently rechecked

**P2 — Service-independent capability lists blur organic and paid work.** `studio.cjs` calls `toolChecks(id)` using only the role ID. Because `growth-analyst` lists both `instagram-insights` and `meta-marketing-api`, an Instagram-organic measure stage requests Marketing API capability, while a paid campaign measure stage requests Instagram organic insights. The generated organic publishing stage also includes the paid-activation budget gate because the gate is attached to every stage containing `if-authorized`.

Reproduction: `plan({...validBrief, service: 'instagram-organic'})` yields `meta-marketing-api` under the final stage's `capabilityChecks`, and its `publish-if-authorized` stage contains `For paid activation: actual authorized budget, dates and currency`. The equivalent `meta-ads` plan includes `instagram-insights` in measurement stages regardless of need.

Impact: these are planning outputs, so they do not grant access or spend money. They can nevertheless cause an agent to declare unrelated access missing, request unnecessary account access, or confuse an organic client's prerequisites. Correct the capability selection using service/stage context; restrict the spend gate to paid activation. Add regression coverage that organic-only plans and packets do not list paid-account requirements, and paid-only plans do not require organic insights absent explicit cross-channel scope.

**Resolution verified:** `toolChecks` now accepts service/stage context. Organic measurement selects Instagram insights/client data; paid measurement selects Marketing API/client data. Paid budget gates occur only on `launch-if-authorized`. Additional read-only assertions verified both generated plans and growth role packets, confirmed organic content planning does not require a publishing API, and confirmed social QA does not request Git. All assertions passed. The six Node tests were rerun after the fix and all passed.

## Improvements worth making, not release blockers

- Capability applicability is now explicit: live social actions/results require live access, offline planning can continue, and browser testing applies when verifying a live journey/destination. The fix also removes publishing access from content planning and Git from social QA. General role packets remain broader than individual stages; retain the documented distinction between applicable capabilities and prerequisites for every action.
- Consider service-stage output descriptions. Currently both `content-plan` and `publish-if-authorized` inherit the Instagram role's same broad delivery description including publication receipts. The skill bodies distinguish drafts from publication, so this is not a false success claim, but concrete stage outputs would make handoffs easier to audit.
- Mixed visual AI/automation work must be split into a linked app/design task. The `ai-solution` and `automation` routes have no creative stage. The shared coordination skill already instructs splitting mixed services; retain this rule and do not interpret those service routes as authority to independently design a customer-facing UI.

## Executed acceptance evidence

Command: `node --test tests/studio.test.cjs` from `D:\FA-ai-Labs\control`.

Observed: **6 tests passed; 0 failed**. Covered deterministic service plans, existing role/skill references, Grok-before-implementation routing, unavailable publishing capability visibility, relevant packet selection, invalid/execution-input rejection and equality of the 26 native copies with canonical files. Frontmatter checks found no `allowed-tools`, hooks or agent/context overrides. This validates packaging and planning contracts, not external access or business results.

Additional read-only Node dry-runs used synthetic briefs in memory; no fixture files, tasks or queue jobs were created:

| Scenario | Brief and expected work | Observed outcome |
|---|---|---|
| Client app | Bakery pickup reservations; catalog/order/admin journeys; tenant isolation; keyboard checkout and failed-payment states | `discover → design → build → verify → handoff`; Grok creative director precedes terminal product engineer; build explicitly requires versioned approved design and one claimed executor; independent QA follows |
| Inbound CRM automation | Signed inbound enquiry webhook to test CRM; duplicate/concurrent delivery, uncertain write and outage recovery | `discover → build → verify → handoff`; automation skill includes signatures/replay controls, deduplication, bounded retry, uncertain-outcome reconciliation and owned failure; no design or paid-media work introduced |
| Instagram organic versus paid | Fitness studio organic Reels/carousels and qualified-inquiry measurement; compared with a separate Meta lead-campaign planning brief with no budget authorized | Separate `instagram-organic` and `meta-ads` routes; organic has no paid-media executor; paid has measurement/campaign planning and Grok creative before conditional launch; both remain `draft-plan`; the capability/gate leakage described above is reproducible |

For all four generated plans across these three scenarios: draft status remained `draft-plan`; original brief was retained; each stage's role packet explicitly stated it creates no agent, connection, authorization, claim or execution. Dependencies referred to the preceding stage's stable task-derived ID. No service was contacted.

## Permission and truthfulness review

- `studio.cjs` reads local files and returns/prints a plan or packet; it contains no queue submission, API dispatch or process spawn.
- Skill frontmatter contains only name, description and metadata. This avoids Claude's permission-changing `allowed-tools` behavior.
- Skills preserve the existing board, single claim/executor, normal terminal gates, registered-profile bridge, frozen website baseline and stopped-campaign decisions.
- Provider/subscription distinctions are explicit; AI model access is marked per-job-required. Instagram and Meta capabilities are labelled unverified-client-connection. Grok role ownership is labelled separately from proven skill adoption.
- Publishing and paid skills require exact account/version authorization and real receipts, reconcile unknown outcomes before retry and do not claim drafts were sent or published.
- Discovery, engineering and measurement instructions prohibit fabricated baselines, unsupported ROI claims, zero-filled unavailable metrics and ungrounded promises.
- The native sync helper checks managed destination hashes before changing owned copies and does not delete unrelated packages. Review invoked its check-only path through tests.

## External and runtime acceptance still separate

The corrected CrewAI binding scans the canonical parent directory, filters discovered metadata to the selected role and activates only selected skills. This reviewer independently ran `.venv-crewai\Scripts\python.exe studio/validate_crewai.py` with bytecode writes disabled. It exited successfully and reported CrewAI 1.15.33, 13 skills, 12 roles, discovery/activation/Agent-field validation passed and zero model calls. This validates installed offline compatibility, not provider access or an executing crew. The coordinator also reported that official CLI scaffolding requires login, so locally authored portable packages should not be described as CLI-created.

No claim is made here that Grok natively discovers these directories, Alfred read the latest handoff, a cloud coordinator adopted the packages, Instagram/Meta client access works, or a Grok-originated task reached Acer. Those require their own observed acknowledgments and end-to-end receipts. Existing hourly follow-up should stay paused when its unresolved integration is externally blocked.

## Final disposition

Planning/packaging, offline CrewAI compatibility and skill content: **accepted; the P2 separation issue is fixed and rechecked**. External integration: **not established by these tests**. No remaining blocking implementation finding was identified in the reviewed scope. The review introduced no execution authority and no new recurring work.
