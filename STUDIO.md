# FAAI Labs studio skills

ChatGPT leads the studio. Alfred coordinates delivery and alternate intake. Existing Grok agents create visual direction; Codex CLI and Claude Code implement technical work and approved designs. This package adds expertise and handoff structure to those roles. It does not launch another agent system or replace the board/queue.

## Roles and service delivery

| Role | Owner | Delivery |
|---|---|---|
| Studio director | ChatGPT / main cloud coordinator | Priorities, scope, assignments and final decisions |
| Delivery operations | Alfred | Dependencies, receipts, blockers and continuity |
| Business analyst | Sales & Proposals, with Research | Process evidence, options, scoped pilot and value hypothesis |
| Creative direction / UX | Grok design agents / figma bro | Visual concepts, approved designs, assets and interaction states |
| App and website engineer | Engineering Lead through Codex/Claude | Working product journeys and reviewable code |
| Automation engineer | Engineering Lead through Codex/Claude | Reliable integrations, retries and recovery |
| Applied AI engineer | Engineering Lead with Research | Evaluated AI systems, cost/latency and failure handling |
| Instagram lead | social media manager | Organic strategy, content packs and authorized publishing |
| Paid media | social media manager (retired Paid Media bot's successor) | Budgeted Meta tests, tracking and campaign decisions |
| Growth analyst | CRM Operations Manager | Reconciled performance and business outcomes |
| Quality lead | QA | Independent acceptance and release evidence |
| Client success | Client Support | Handover, training, support and owned follow-up |

These are reusable capability assignments, not twelve newly running bots. Mobile-specific, video, SEO or industry expertise can be attached to the relevant task when required. Marketing skills do not imply connected client accounts.

Services: app, website, automation, ai-solution, instagram-organic, meta-ads and client-support. Every service includes explicit stages and deliverables. Mixed engagements use linked service tasks under a shared parent brief. The role manifest is studio/agents.json; service routes are studio/services.json; observed tool readiness is studio/capabilities.json.

## Use on a real job

Copy studio/brief.example.json into a client-scoped location and replace its example fields. Include a stable task ID, client, outcome, scope, acceptance, authorized data sources, constraints and next checkpoint. Keep secrets and private customer records out of the shared repository.

```powershell
node studio.cjs roles
node studio.cjs plan path-to-client-brief.json
node studio.cjs packet automation-engineer path-to-client-brief.json
```

The plan and packet commands are read-only preparation. They do not create board tasks, claim work, connect accounts, schedule posts or launch commands. ChatGPT/Alfred records authorized tasks on the live board using RUNBOOK.md, then assigns one executor. Each handoff carries the same task/source identity, artifact, acceptance evidence, remaining work, next owner and checkpoint. Role tool lists are capability checks, not proof of access on every host.

## Installed skill formats

- Canonical portable packages: skills/faai-*/SKILL.md, 13 packages, version 1.0.0, plus skills/website-fast-dev/SKILL.md (imported general website build skill; its references/ files were not included, so it uses its built-in condensed fallback).
- Codex project discovery: .agents/skills/faai-*/SKILL.md.
- Claude Code terminal project discovery: .claude/skills/faai-*/SKILL.md.
- Third-party package, not under skills/: Impeccable 4.13.2 (pbakaus/impeccable, Apache-2.0) in .claude/skills/impeccable, .agents/skills/impeccable and .claude/agents/impeccable-*.md. Installed with `npx impeccable install -y --providers=claude,codex --scope=project`; update with `npx impeccable update`, not sync-native. Its hooks (.claude/settings.json, .codex/hooks.json) only run the Impeccable design detector after Edit/Write and at Stop, and are no-ops if the skill is absent. They change no permissions. The engine binary downloads on first use from GitHub releases and is verified against engine-checksums.txt; the skill bundle comes from impeccable.style.
- Native copies are exact, hash-checked copies. Run `node studio/sync-native.cjs` after canonical edits; `--check` verifies without writes. Modified/unmanaged destinations are not overwritten. No global instructions or permission settings are changed.
- Start terminal work from this control checkout to use its native skills. Other client repositories do not automatically inherit them: supply the generated role packet explicitly with their scoped job, or deliberately install the relevant packages there. Existing chats may need a new execution/session to discover new project skills.
- Grok/Alfred and the cloud coordinator receive explicit file/role packets through their existing handoff. File presence alone does not prove adoption; see evidence/STUDIO-BUILD.md for acknowledgments or blockers.

No portable package declares allowed-tools, hooks or dynamic shell metadata. In particular, Claude's allowed-tools can grant preapproval while CrewAI treats it differently; omitting it preserves existing gates.

## CrewAI runtime

The isolated .venv-crewai contains pinned crewai==1.15.33. It is ignored by Git and does not replace existing tools or the queue. The CLI returned: `Please sign up/login to CrewAI+ before using the CLI. Run 'crewai login' to sign up/login.` Consequently the official scaffold and registry workflow is externally blocked on interactive CrewAI+ authentication. Local filesystem packages were authored and tested directly with the installed runtime. No registry publication or organization membership is claimed.

studio/crewai_bindings.py provides role-specific paths and metadata discovery; full instructions activate only when explicitly requested. An already configured CrewAI agent can take `skills=skill_paths("automation-engineer")` along with its separately supplied model/tools. No model is selected, no crew is started and no API calls or charges are caused by the binding. Do not replace Grok's creative owner with a new CrewAI model just to use the skills.

```powershell
.\.venv-crewai\Scripts\python.exe studio/validate_crewai.py
node --test tests/*.test.cjs
node studio/sync-native.cjs --check
```

## Connection and recovery boundaries

Instagram publishing, insights and Meta advertising require each client's actual account connection, permissions and authorized scope. None is verified by this build. Paid account access is separate from organic publishing; messaging is separate again. Do not claim metrics, messages, posts or spend before the provider returns evidence. Unknown external write outcomes require reconciliation, not a fresh request.

The board retains all historical plans and coverage gaps. This build does not silently complete older audit tasks. The final FAAI website remains frozen, stopped campaigns stay stopped, and the hourly follow-up stays paused. Existing explicit jobs can continue through the unchanged Acer queue/bridge.

Research and primary sources: docs/research/2026-10-30-ai-studio-agent-skills.md. Refresh platform details when enabling a new client integration or when the provider changes its API; never hard-code an old scope/metric assumption as permanent policy.
