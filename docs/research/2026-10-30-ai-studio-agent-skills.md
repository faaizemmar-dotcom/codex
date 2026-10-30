# FAAI Labs: skilled agents and delivery capabilities

Research date: 30 October 2026. Prepared for the existing control repository. This report recommends capability assignments and acceptance criteria; it does not claim these integrations are installed, authorized, or running.

## Decision

Use the existing team with focused skill packages, a shared task contract, and evidence-based completion. Do not create another queue or a large parallel roster. ChatGPT remains head of coordination; Alfred handles operations and alternate intake; existing Grok agents own visual concepts, UI/UX, branding, graphics, motion and aesthetic approval. Codex CLI and Claude Code implement technical work and approved Grok designs through the existing execution arrangement. A skill adds expertise, not credentials, a running process, or permission to perform an action.

This recommendation preserves the decisions in [AGENTS.md](../../AGENTS.md), [COORDINATOR.md](../../COORDINATOR.md), [RUNBOOK.md](../../RUNBOOK.md), [BRIDGE.md](../../BRIDGE.md), and [plan inventory review](../../evidence/PLAN-INVENTORY-REVIEW.md). Those local records, rather than vendor marketing, define the studio's current operating model. The final website baseline remains `850645359161c5224788c9a70bb4fd3e4bda6d8d`; this research makes no website changes. Existing stopped campaigns and paused follow-up remain stopped/paused.

## Verified CrewAI compatibility

The complete [CrewAI documentation index](https://docs.crewai.com/llms.txt) was fetched before exploring individual pages. It resolved to versioned v1.15.33 documentation, including Skills, Agents, Tasks, Crews, Flows, persistence/checkpointing and production architecture. Both the [versioned Skills page](https://docs.crewai.com/v1.15.33/en/concepts/skills) and [edge Skills page](https://docs.crewai.com/edge/en/concepts/skills) currently describe the supplied API; this feature is not confined to an unverified edge-only example.

Verified documentation facts: `Agent(skills=[...])` and crew-level skills are supported; domain instructions load on relevance, while explicitly activated skills stay loaded. Agent-level definitions take precedence over same-named crew skills. `SKILL.md` requires a name and description; the directory must match its name. The intended scaffold command is `crewai create skill NAME`. Tools, MCP servers and apps are separately configured. The experimental `allowed-tools` field does not create callable tools. Version pins are available for registry skills. [CrewAI Skills](https://docs.crewai.com/v1.15.33/en/concepts/skills)

Read-only inspection of the released [PyPI package metadata](https://pypi.org/pypi/crewai/json) and its downloaded-in-memory wheel independently confirmed:

- Release `crewai==1.15.33`; supported Python range `>=3.10,<3.14`.
- `BaseAgent.skills` and `Crew.skills` accept paths, skill objects or strings.
- `crewai.skills` exports `discover_skills` and `activate_skill`.
- The console entry point is `crewai_cli.cli:crewai`; dependency `crewai-cli==1.15.33` supplies the separate CLI.
- Wheel SHA-256: `c52e39ca9c3e0108a33a6343be37deddd3c38f268d9eae7df3b4b256936980bc`.

This research agent executed no wheel code and installed nothing. At the initial research check, the configured Python 3.13 environment returned `PackageNotFoundError` for `importlib.metadata.version('crewai')`, and no `crewai` command was found on the current PATH. The implementing coordinator subsequently reported installing pinned 1.15.33 once in an isolated `.venv-crewai` and attempting the official scaffold command, which required CrewAI+ login. Local portable packages were authored directly and validated with the installed runtime. Treat its build/test evidence as the authority for the resulting local installation. This report independently verifies release compatibility, not model authentication or live execution.

The current [Agents reference](https://docs.crewai.com/v1.15.33/en/concepts/agents) documents iteration, execution-time, request-rate and retry limits. It also marks legacy `allow_code_execution`/`code_execution_mode` deprecated and says `CodeInterpreterTool` was removed from `crewai-tools`, although older examples remain on the page. **Do not copy the pasted CodeInterpreterTool example into this build.** Keep coding execution in the established Codex/Claude terminal path.

[Tasks](https://docs.crewai.com/edge/en/concepts/tasks) support structured output models and guardrails, but failed conversion can leave only raw output. [Flows](https://docs.crewai.com/v1.15.33/en/concepts/flows) provide persisted state, including resume/fork modes; the documentation notes missing restore IDs can fall back silently. Recommendation: explicitly validate structured results and known recovery IDs. Neither feature establishes exactly-once external side effects or replaces the authoritative board and queue receipts.

## Codex, Claude and Grok skill delivery

Codex discovers repository skills under `.agents/skills`, scanning from its working directory up to the repository root. This supports version-controlled local packaging; it does not synchronize arbitrary local files into every remote chat. [Official Codex skill locations](https://learn.chatgpt.com/docs/build-skills)

Claude Code terminal project skills belong at `.claude/skills/<name>/SKILL.md`. Relevant instructions load when selected. Current documentation distinguishes local terminal sessions from cloud project threads, which do not automatically read repository project skills. Crucially, Claude's `allowed-tools` grants tool pre-approval during the invoking turn; its meaning differs from CrewAI's metadata-only field. [Official Claude Code skills](https://code.claude.com/docs/en/skills)

Recommendation: maintain canonical domain content with generated or verified copies for the supported repository paths. Omit `allowed-tools`, hooks and dynamic shell-execution metadata from shared packages so packaging cannot widen existing gates. Check content hashes to prevent divergent copies. Do not infer that Grok bots natively discover CrewAI, Codex or Claude skill folders: that capability was not established. Supply Grok and Alfred explicit role briefs/reference packets through their supported existing handoff, and require an actual read/acknowledgment before calling the knowledge adopted. This applies equally to the cloud coordinator.

## Recommended capability ownership

These are assignments to existing roles, not instructions to launch eleven new autonomous bots. One person or agent can carry several skills; independent review is a separate task assignment when risk warrants it.

| Capability | Existing accountable role | Required focused skills | Concrete handoff |
|---|---|---|---|
| Coordination and scope | ChatGPT head | Intake normalization, prioritization, duplicate detection, dependency mapping, acceptance criteria, conflict resolution, recovery | One board task with scope, owner, executor, artifact and completion evidence |
| Operations and delivery | Alfred; Projects Manager; OPERATIONS | Plan reconciliation, capacity, handoff receipts, client reporting, blocker escalation, delivery checklist | Acknowledged task receipt, current source references, next action and unresolved commitments |
| Business discovery and AI solution design | Product Manager; Research; Engineering Lead | Process mapping, stakeholder questions, baseline measurement, feasibility, build/buy assessment, ROI assumptions, experiment design | Problem statement, observed baseline, target outcome, data/access needs and pilot acceptance |
| Creative direction and UI/UX | Grok: figma bro, Presentation Designer and relevant design agents | Brand systems, user journeys, information architecture, interaction states, responsive behavior, typography, motion, visual QA | Versioned approved design, assets, tokens, responsive/state specifications and rationale |
| Apps and websites | Engineering Lead; Build Desk Team; Codex/Claude executors | Architecture, API/data contracts, frontend/backend work, authentication, migrations, tests, performance, source control | Reviewable commit/PR, reproducible checks, trace to approved design and release notes |
| Automation and integrations | Engineering Lead; OPERATIONS; CRM Operations Manager | API/webhooks, schema validation, idempotency, retry/backoff, secret handling, reconciliation, alerts | Workflow definition, replay-safe sample run, failure/recovery evidence and operating runbook |
| AI systems and evaluation | Research; Engineering Lead; QA | Data preparation, retrieval, prompt/tool design, evaluation datasets, groundedness, escalation, latency/cost measurement | Versioned eval set, baseline comparison, failure examples, measured limits and rollback choice |
| Quality and release operations | QA; Website Ops | Code review, threat-informed security, accessibility, critical-journey testing, deployment checks, backups/restore | Findings by severity, evidence, remaining risks and explicit release decision |
| Instagram organic and community | social media manager; Customer Proof; Client Support | Audience/offer research, content pillars, Reels scripts, carousel copy, calendar, moderation, inbound lead triage | Approved content pack, rights record, publication receipt when authorized, qualified-lead log |
| Meta paid media and measurement | Paid Media; Research; Finance & Admin | Campaign objective, conversion design, creative experiments, spend controls, analytics, attribution limitations | Campaign proposal, approved budget envelope, measurement plan and reconciled performance report |
| Client lifecycle | Sales & Proposals; CRM Operations Manager; Client Support | Scoping, proposals, change control, onboarding, knowledge transfer, support triage, retrospectives | Agreed deliverables, client acceptance, support ownership and reusable lessons |

Native mobile, specialized data engineering, technical SEO, video production and regulated-industry expertise are optional assignments when a client brief requires them. Do not create idle permanent specialists merely to make the organization chart look complete. Grok remains the aesthetic decision owner even when a terminal executor implements a design.

Implementation-time roster correction (Alfred's live report, 30 October 2026, 10:16 IST): the old Paid Media bot is retired and merged into social media manager. The implemented paid-media capability is therefore assigned to that existing successor, while its organic and paid skill scopes remain separate. Consult the current studio/agents.json rather than treating the earlier role labels in this research table as a live bot inventory.

## Skill package specification

Recommended initial modules: studio coordination; business discovery; Grok design handoff; app/web engineering; automation reliability; AI evaluation; security/accessibility/QA; release operations; Instagram organic; community and lead triage; Meta paid media; measurement; client delivery. Split a module only when its instructions or tool requirements become materially different.

Each package should contain a concise `SKILL.md` and only necessary references/templates. Recommended contents are:

1. Trigger and scope: the tasks it handles and the tasks it routes elsewhere.
2. Required inputs: client/task ID, source revision, brief, acceptance criteria, constraints and relevant capability status.
3. Procedure: a small sequence of decisions and actions, with verification at meaningful boundaries.
4. Output contract: exact deliverables, source/commit references, tests, evidence, remaining uncertainty and next owner.
5. Tools required: callable adapter names and read/write capability, with authentication status recorded outside the skill. No embedded credentials.
6. Recovery: stop conditions, safe retry behavior, checkpoint expectations and escalation owner.
7. Version and references: source dates and refresh triggers for changing platform rules.

Keep a short shared policy on every execution: authority, task identity, client isolation, permission boundaries, no fabricated evidence and no unrecorded side effects. Load specialist instructions only when relevant. Client facts, brand assets and business data belong in scoped reference material, not a giant universal instruction file. This is a studio packaging recommendation, not a claim that instructions enforce security by themselves.

## Instagram and Meta: separate organic, conversation and paid work

First-party Meta material was consulted through Meta's official Postman workspace because several `developers.facebook.com` pages returned HTTP 429 or were inaccessible. Do not interpret that documentation failure as an account authorization result.

**Verified integration boundaries.** Instagram Login supports professional accounts and uses the `instagram_business_*` scope family; its listed publishing scope is `instagram_business_content_publish`, alongside `instagram_business_basic`. It cannot access ads or tagging. [Meta Instagram Login collection](https://www.postman.com/meta/instagram/folder/1z5vxzu/instagram-api-with-instagram-login)

The Facebook Login route requires a linked Page and professional Instagram account. Its collection lists `pages_show_list`, `instagram_basic`, `instagram_content_publish`, `pages_read_engagement` and `instagram_manage_comments`; these are collection requirements, not a reason to request every permission for every operation. Consumer accounts are excluded. [Meta Facebook Login documentation](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api?entity=request-23987686-10bf8bf7-d9b7-4340-9c66-61d3ce683a87)

Messaging with Instagram Login requires `instagram_business_manage_messages`; the documented recipient must already have sent a message to the professional account. This is not a cold-outreach mechanism. [Meta Send API documentation](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api?entity=request-23987686-3fe78620-2258-44b6-893f-42d76c7200d7)

Marketing API access separately requires an app, access token, ad account and appropriate permissions. Meta documents Standard Access for an app managing its own ad account and Advanced Access `ads_read` and/or `ads_management` for other people's accounts. [Meta Marketing API requirements](https://www.postman.com/meta/facebook-marketing-api/collection/0zr4mes/facebook-marketing-api-mapi)

**Insights verification gap.** The current first-party [Instagram Login insights guide](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/insights) and [Facebook Login insights guide](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-facebook-login/insights) could not be read in this research session. Therefore no exact current insights permission/metric mapping is certified here. The adapter must verify its selected login route, token scopes, API version, metric availability and a successful authorized read before marking analytics connected. A previously working metric or third-party copied scope list is insufficient evidence.

Recommended organic skill outputs: audience/problem/offer brief; content pillars tied to customer questions; Reels hook/script/storyboard; carousel outline; caption and CTA; Grok-approved visuals; captions/accessibility treatment; asset/music rights record; calendar with timezone; owner approval; publication receipt containing account and media ID. Draft creation and successful publication must be separate states.

Recommended community outputs: classification, response draft, conversation context, consent/preferences where applicable, escalation reason and CRM handoff. Check the current platform messaging rules before each integration release; never promise bulk unsolicited DMs.

Recommended paid outputs: business objective and conversion event; audience/placement assumptions; campaign/ad-set/ad structure; Grok creative variants; hypothesis and test plan; explicit account, spend limit, dates and currency; tracking validation; paused draft where supported; activation receipt only after authorized activation. Skill availability is not spend authorization. Existing stopped campaigns stay stopped.

Measurement should report denominators and limitations. Organic: reach, available viewing/retention metrics, saves/shares per reach, qualified inquiries, bookings and attributable pipeline. Paid: spend, CPM, CPC, CTR, conversion rate, CPA and ROAS only when conversion/revenue data is reliable. State time window, timezone, attribution settings and source. Preserve unavailable values as unavailable. A dashboard correlation does not prove incrementality; use a suitable controlled experiment when the client needs a causal claim.

## Delivery standards and measurable acceptance

The following are proposed studio standards, tailored per client rather than universal vendor guarantees.

**Apps/websites:** acceptance criteria mapped to working user journeys; reviewed source revision; reproducible build; critical integration/E2E checks; auth and authorization tests; measured performance against an agreed budget; backup/rollback procedure where relevant. Use [WCAG 2.2](https://www.w3.org/TR/WCAG22/) as the accessibility target, normally AA: include keyboard, focus, labels, contrast and screen-reader checks. Automated scans alone do not demonstrate conformance. Use the current [OWASP ASVS 5.0.0](https://asvs.owasp.org/) requirements to select and record applicable security checks; do not label an untested application compliant.

**Automations:** defined input/output schemas; idempotent effects; retry limits and backoff; duplicate/webhook replay tests; expired-credential behavior; interruption recovery; side-effect receipts; alerts tied to an owner. Measure successful runs, duplicate effects, recovery time and observed manual effort saved. A successful single demo does not establish production reliability.

**AI solutions:** define task success before choosing a model; compare with the current human/process baseline; keep a held-out set with normal, edge and adversarial cases; score material business errors and escalation behavior; record model/prompt/tool versions, latency and per-job cost. [OpenAI's evaluation guidance](https://developers.openai.com/api/docs/guides/evaluation-best-practices) supports task-specific datasets, explicit metrics, comparison and continuing evaluation. Client thresholds must be negotiated from risk and baseline, not copied from example percentages.

External pages, documents, inbound messages and retrieved context can contain hostile instructions. [OWASP prompt-injection guidance](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) explains why retrieval alone does not eliminate that risk. Recommendation: test attempts to override workflow policy, exfiltrate client data, cross tenants or invoke unauthorized tools; enforce limits in adapters, not only in prompts. [NIST AI RMF and its generative-AI profile](https://www.nist.gov/itl/ai-risk-management-framework) supply risk-management guidance; they are not certifications of this studio.

**Business projects:** document current process volume, time, cost and failure modes; distinguish measured facts from assumptions; run a bounded pilot; compare outcomes; include adoption and support costs. A sensible non-AI automation is an acceptable solution when it achieves the goal more reliably.

## Handoffs, recovery and completeness

Recommendation: use the existing board protocol unchanged. Every execution has one claim, one named executor, one approved brief/profile identity and evidence-based acceptance. ChatGPT and Alfred can both receive work, but intake creates or links the same authoritative task. Similar requests are reconciled before execution; a fresh chat is not a new independent instruction stream.

A handoff includes task ID, client, latest source/artifact path or URL, commit/revision, accepted design reference, result, checks, remaining work, current blocker and receiving owner. Require an acknowledgement or observable board receipt before claiming Alfred or another agent has saved it. A file written locally is not proof that a cloud agent can read it.

On interruption, retain checkpoint and claim information. Inspect process/queue/remote receipts and external side effects before retrying or transferring ownership; stale activity alone does not prove a worker stopped. Reuse operation IDs for retries. Exhausted retries produce a precise blocker with the failed capability, evidence, owner and next action, rather than an endless follow-up loop. Document external integration blockers and keep the hourly follow-up paused while they remain blocked; the idle Acer queue remains available for explicit jobs.

Maintain a requirement-to-task-to-evidence mapping. Mark historical plans as captured, superseded, delivered or unresolved only with evidence. The existing inventory identifies remaining historical coverage gaps, so this report does not certify that every older plan has been recovered. Close those gaps deliberately instead of adding another independent plan list.

## Build boundaries and readiness evidence

| Capability | Evidence required before calling it ready |
|---|---|
| Skill packages | Frontmatter/structure validation, ownership map, relevant triggers and sample task coverage |
| CrewAI runtime | Pinned isolated environment, real discovery/activation test, explicit adapter/model configuration; not established by this research |
| Grok-to-board-to-Acer integration | A genuinely Grok-originated identified request, matching board/queue receipts and result acknowledgment; local/cloud synthetic tests alone do not prove this |
| Alfred saved handoff | An actual Alfred acknowledgment naming latest paths/revision and queue handoff |
| Instagram publishing | Authorized account, selected login route/scopes, supported media flow, permission-preserving end-to-end receipt |
| Instagram insights | Current primary-source scope/metric mapping plus authorized read; exact mapping remains unresolved here |
| Meta client ads | Correct client asset access, required access tier, explicit campaign authorization and bounded spend; no campaign activated by this report |
| Always-available coordination | A supported invoked/scheduled mechanism with operating evidence; an idle cloud chat must not be described as a perpetual agent |

Skills and templates can be delivered before these external capabilities are connected, provided their status is explicit. The recommended final build extends the existing control repository and executor arrangement, leaves gates intact, and separates prepared expertise from verified live capability.
