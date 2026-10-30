# FA.ai Labs: Plans & Commitments Inventory, v2 (READ-ONLY second pass)
Compiled 30 Oct 2026, ~8:20 AM IST for Alfred. v1 is kept at INVENTORY-v1.md. All 71 v1 IDs are kept. New IDs are marked **[NEW]**, and statuses that changed from v1 are marked **[v2 Δ]** with a reason.
Nothing was changed, sent, deployed, spent, resumed or queued. No agent was messaged.
Labels: CONFIRMED = observed in a file or log this pass. REPORTED = an agent's transcript or memory says it. UNKNOWN = no record. No dates were invented.
Columns: **Kind** = PLAN (a future commitment) or EVIDENCE (completed with an artefact). The completed evidence is also gathered in §12.
Routine states: "last run" is what the transcripts show. "Enabled now" is UNKNOWN unless stated, because routines are stored server-side and can't be seen from the box (ROUTINES-AND-SOCIAL.md, VERIFIED limit).

## 0. Approved architecture decisions (ARCH) [NEW]
| ID | Decision | Source | Owner | Status | Exists vs missing | Next action | Checkpoint (IST) |
|---|---|---|---|---|---|---|---|
| ARCH-01 | ChatGPT is head; both chats can receive briefs | parent chat t79u; memory (30 Oct) | Faaiz | active (decided) | Exists: decision in memory. Missing: written brief-routing protocol | Spec the protocol at design stage | UNKNOWN |
| ARCH-02 | Alfred coordinates Grok agents + execution and reports evidence to ChatGPT | t79u; memory | Alfred | active | Exists: role. Missing: defined report format/channel to ChatGPT | Spec | UNKNOWN |
| ARCH-03 | Grok agents own all visual/UI/UX/web/graphics/motion decisions; Codex/Claude Code implement only | t79u; memory | Grok design agents (figma bro is the current design role, REPORTED) | active | Missing: named design approver per brief | Spec | UNKNOWN |
| ARCH-04 | One shared online task board | t79u | UNKNOWN (no owner assigned) | blocked: approved direction, NOT implemented | Exists: none. Stale Command Board only (see AGT-08) | Design/spec | UNKNOWN |
| ARCH-05 | Single-claim execution via the D: queue (one worker, one owner + acceptance criteria per job) | parent chat t74–t78; memory | Engineering Lead | active, VERIFIED (job b79eab3b PASS, reviewed) | Exists: queue, tools.json, Grok submission proven | none | done 30 Oct 7:05 AM |
| ARCH-06 | Acer/cloud overflow when the PC is busy | t79u | UNKNOWN | deferred: proposed, NOT verified; no cloud worker exists | Missing: everything | Spec only | UNKNOWN |
| ARCH-07 | Recovery: queue recover/start procedure | parent chat t78 (stale PID 17148 → restart as 10836) | Faaiz/ChatGPT (performed) | active: procedure exists and was used once | Missing: automatic stale-heartbeat alert | Spec | UNKNOWN |
| ARCH-08 | Budgets | memory (Founder approval for any new spend); finance/tool-costs.md ("we pay" UNKNOWN) | Finance & Admin | blocked: no budget set | Missing: per-workstream/per-job budget, usage caps | Founder sets budgets | UNKNOWN |
| ARCH-09 | Review gates | memory (standing rules); queue `needs_review` state (t77–t78); QA independent review | QA / Faaiz | active (partial) | Exists: QA gate, Founder gate for deploy/spend/publish, queue review state. Missing: written gate list on the board, design-review gate for Grok designs | Spec | UNKNOWN |

## 1. Website (WEB)
| ID | Title | Kind | Source | Owner | Status | Next action | Dependency | Checkpoint |
|---|---|---|---|---|---|---|---|---|
| WEB-01 | Preserve the final website (v8 + r14 page + r15 worker), FROZEN | PLAN | HANDOFF-LOG §K,§L3; memory 30 Oct | Website Ops (guard) | active | No changes | — | UNKNOWN |
| WEB-02 | Preview 436b595b, rollback beffe7d0 | EVIDENCE | HANDOFF-LOG §K | Website Ops | done | — | — | 29 Oct 1:30 PM |
| WEB-03 | Local git baseline @ 850645359161… + review worktree | EVIDENCE | t75u; memory | Faaiz/ChatGPT | done | — | — | 30 Oct |
| WEB-04 | Old "no git repo" blocker | — | SUMMARY.md §A | — | superseded → WEB-03 | — | — | — |
| WEB-05 | Push source to a private GitHub repo | PLAN | Alfred's t73 handoff | Engineering Lead | deferred (Founder) | Faaiz decision | Founder | UNKNOWN |
| WEB-06 | Round-3b perf build: QA PASS + figma bro sign-off (local) | EVIDENCE/PLAN | HANDOFF-LOG §N; QA, Website Ops, figma bro transcripts | Website Ops | superseded → WEB-01 freeze. **Conflict:** Website Ops says it's "holding until Faaiz's yes", i.e. it still considers it pending | Tell Website Ops it's superseded (Alfred, after review) | Founder | — |
| WEB-07 | P8 preview test deploy + PageSpeed | PLAN | HANDOFF-LOG §N; Build Desk transcript | Website Ops | cancelled (freeze) | — | — | — |
| WEB-08 | P6 tag hidden <430px | PLAN | HANDOFF-LOG §M; Build Desk ("leave as it ships") | Faaiz | blocked (Founder; freeze implies as-is) | Faaiz confirm | WEB-01 | UNKNOWN |
| WEB-09 | P9 two-column cards (spec: directive-003/P9-card-titles-768-spec.md) | PLAN | HANDOFF-LOG §M | Faaiz | blocked (on hold; freeze) | Faaiz confirm | WEB-01 | UNKNOWN |
| WEB-10 | Matrix concept | — | memory 29 Oct | — | cancelled | — | — | — |
| WEB-11 | Go-live faailabs.com + DNS (currently not our worker) | PLAN | WEBSITE-BASELINE §6–7 | Faaiz | blocked | Founder + Squarespace 2FA | — | UNKNOWN |
| WEB-12 | Legal pages, privacy contact, lead retention, faq/FAQ | PLAN | WEBSITE-BASELINE §6; compliance-r13/LEGAL-CHECKLIST.md (overall FAIL) | Faaiz | blocked | Founder | WEB-11 | UNKNOWN |
| WEB-13 | WO-2 WhatsApp-button fix | EVIDENCE? | WEBSITE-BASELINE lists qa-wa PASS WITH FIXES; board says "NOT SENT" | Website Ops | unknown → probably superseded by WEB-01 | **Missing:** a record that the fix is in the 436b595b build (qa-wa report vs build diff). Next: Website Ops | — | UNKNOWN |
| WEB-14 | Stale `fa-site/prod/` (do not use) | PLAN | HANDOFF-LOG §L4 | Website Ops | active (kept) | Deletion is Founder-only | Founder | UNKNOWN |
| WEB-15 [NEW] | Nine `.secrets` copies across the build folders: cleanup "approved" (REPORTED), status UNCERTAIN | PLAN | WEBSITE-BASELINE §6 | Alfred (security housekeeping, memory 29 Oct) | unknown | **Missing:** a listing of the copies' current locations. Next: Alfred/Engineering Lead (read-only check) | — | UNKNOWN |
| WEB-16 [NEW] | Business Development Manager's earlier hero/car redesign files (`fa-site/FA-ai-Labs-site.html`, walkthrough.mp4) | — | BD Manager transcript | — | superseded → WEB-01 (v8 frozen) | none | — | — |

## 2. Social / launch (SOC)
| ID | Title | Kind | Source | Owner | Status | Next action | Checkpoint |
|---|---|---|---|---|---|---|---|
| SOC-01 | Launch image + bio on @fa.ai.labs | EVIDENCE | social mgr transcript | social media manager | done | see SOC-06 | 28 Oct ~5:30 PM (REPORTED) |
| SOC-02 | "Chaos. Sorted." posted ~5:06 PM, deleted by Faaiz | EVIDENCE | OPERATIONS transcript | OPERATIONS | cancelled (deleted) → SOC-11 | — | 29 Oct |
| SOC-03 | Reels at 6/7/8 PM | PLAN | OPERATIONS transcript | OPERATIONS | cancelled → SOC-11 | Resume only on Faaiz's word | — |
| SOC-04 | ₹1,000 boost | PLAN | OPERATIONS, social mgr transcripts | OPERATIONS | cancelled, ₹0 → SOC-11 | — | — |
| SOC-05 | "Reel posts 29 Oct" routine | PLAN | OPERATIONS transcript ("paused the reel routine") | OPERATIONS | paused (last run 5:06 PM 29 Oct; enabled now: paused per OPERATIONS, not seen directly) | Keep paused | — |
| SOC-06 | Launch post URL changed | — | social mgr transcript | social media manager | unknown | **Missing:** platform post history. Next: social media manager (read-only) | UNKNOWN |
| SOC-07 | YouTube channel | PLAN | OPERATIONS ("no channel yet"); ROUTINES-AND-SOCIAL | social media manager | blocked | Founder | UNKNOWN |
| SOC-08 | 30-day strategy/calendar; research playbooks (research/max-views-plan, reel-1m-views-playbook, india-scale-plan, four-reels-captions-timing, instagram-launch-keywords) | PLAN | files reviewed | social media manager + figma bro (design, ARCH-03) | paused (uploads stopped) | Await Faaiz | UNKNOWN |
| SOC-09 | WO-1 verification | EVIDENCE | /workspace/wo1-checks/ (8 PNGs); social mgr transcript | social media manager | done; routine deleted | — | 29 Oct 8:15 PM |
| SOC-10 | Made in India reel + red-sun reel | PLAN | share/FA-MadeInIndia-reel.mp4; Research transcript (red-sun file not found) | social media manager | unknown | **Missing:** a schedule decision and the red-sun file. Next: social media manager | UNKNOWN |
| SOC-11 [NEW] | **Stop decision: Faaiz stopped all uploads at 29 Oct 5:22 PM IST**; reels cancelled; boost cancelled, ₹0 spent | EVIDENCE | OPERATIONS + social mgr transcripts; memory 30 Oct | Faaiz | active (stop in force) | Resume only on Founder's word | — |
| SOC-12 [NEW] | Meta ad account re-login + business info (needed for the boost) | PLAN | OPERATIONS transcript | Faaiz | superseded → SOC-11 | — | — |

## 3. WhatsApp / client support (WA)
| ID | Title | Kind | Source | Owner | Status | Next action | Checkpoint |
|---|---|---|---|---|---|---|---|
| WA-01 | WhatsApp 24/7 watch (every 30 min) | PLAN | whatsapp-watch/state.md (last 29 Oct 11:29 AM); ROUTINES-AND-SOCIAL | WhatsApp Manager | blocked/stale; enabled now UNKNOWN | **Missing:** routine state + a fresh state file. Next: WhatsApp Manager | UNKNOWN |
| WA-02 | Iotamine: quotes received; thank-you reply | EVIDENCE/PLAN | wa-manager/iotamine_state.md ("nothing pending from them"); WhatsApp Mgr transcript | WhatsApp Manager / Faaiz | **[v2 Δ] unknown.** A thank-you was already sent 29 Oct 2:37 AM. No pending draft was found in the transcript pages read, and the chat has disappeared from WhatsApp Web | **Missing:** a draft on file. Next: WhatsApp Manager to confirm whether a reply is still pending | UNKNOWN |
| WA-03 | Iotamine 5-min reply-watch | PLAN | WhatsApp Mgr transcript | WhatsApp Manager | **[v2 Δ] paused** (the agent paused it without Faaiz's answer; last run 29 Oct ~3:28 PM per state file) | Faaiz may confirm | — |
| WA-04 | WhatsApp digest ~10 AM/6 PM (10 AM 29 Oct failed on usage) | PLAN | ROUTINES-AND-SOCIAL | WhatsApp Manager | unknown (enabled now unknown) | **Missing:** routine list. Next: WhatsApp Manager | UNKNOWN |
| WA-05 | FAQ v1 (37 lines, DRAFT awaiting Faaiz) | EVIDENCE | support/faq_v1.md (CONFIRMED) | Client Support | active (awaiting approval) | Faaiz approves | UNKNOWN |
| WA-06 [NEW] | Website lead-alert poller (every 5 min; leads API; heaviest poller) | PLAN | ROUTINES-AND-SOCIAL; wa-manager/last_lead_id | WhatsApp Manager | unknown (enabled now unknown) | **Missing:** routine state, usage. Next: WhatsApp Manager | UNKNOWN |

## 4. Sales / clients (SALES)
| ID | Title | Kind | Source | Owner | Status | Next action | Checkpoint |
|---|---|---|---|---|---|---|---|
| SALES-01 | 33 qualified prospects (H9/M15/L9), none contacted | EVIDENCE | sales/qualification-summary.md; Sales transcript | Sales & Proposals | deferred (outreach hold by Faaiz, 27 Oct 1:58 PM, REPORTED) | Await Faaiz | UNKNOWN |
| SALES-02 | Batch 1 (5 leads) details lost | — | CRM Ops transcript | CRM Ops | blocked (needs re-research or Faaiz to paste) | Faaiz | UNKNOWN |
| SALES-03 | Prospect database (§H) | EVIDENCE | CRM transcript (prospects_db.csv in CRM's own storage); sales/crm-export-prospects-v2.csv | CRM Ops | **[v2 Δ] done, with a conflict.** The box export has **16 data rows** (17 lines) and 17 columns: id, business, contact_and_source, category, potential_service, assigned_rep, stage, last_contact, next_approved_action, follow_up_date, outcome, project, fit_score, top_fit_service, reason, notes, last_updated. All rows are "Qualified – not contacted". CRM Ops reported 34 rows | **Missing:** the 34-row file. Next: CRM Ops to reconcile | UNKNOWN |
| SALES-04 | Active client projects | — | board; Sales transcript | Sales & Proposals | none recorded | — | — |
| SALES-05 [NEW] | Startup-credit pitch copy (pre-launch wording) | EVIDENCE | Sales transcript | Sales & Proposals | done (with Finance & Admin) | — | — |
| SALES-06 [NEW] | Alfred deadline: prospect list by 30 Oct 6 PM IST | PLAN | Sales transcript | Sales & Proposals | done early (superseded by SALES-03) | — | 30 Oct 6 PM |

## 5. Profit OS / Remember / Bot Tracker (PROF, REM, BT)
| ID | Title | Kind | Source | Owner | Status | Next action | Checkpoint |
|---|---|---|---|---|---|---|---|
| PROF-01 | Test API (Render + Atlas M0); NOT launched | EVIDENCE | profitos-deploy/*; qa/profit-os/results | OPERATIONS/Eng Lead/QA | active (testing) | — | UNKNOWN |
| PROF-02 | Security fix PR | EVIDENCE | **[v2 Δ]** Projects Mgr transcript ("GitHub access was already working; PR #16 already on main"); qa/profit-os/pr18/REPORT.md (PR 18 code PASS at be63568) | Engineering Lead | **superseded → PROF-06.** The "GitHub reconnect" blocker is contradicted | none | — |
| PROF-03 | Native a11y/motion/provider/APK checklist | PLAN | profitos-work/tasks/todo.md | Engineering Lead | deferred | Within release approvals | UNKNOWN |
| PROF-04 | Gemini vs OpenAI, brand look, monitoring/privacy owners | PLAN | board | Faaiz (brand look → Grok design agents per ARCH-03) | blocked | Founder | UNKNOWN |
| PROF-05 | Nightly Audit one-off run before beta | PLAN | staff register; audit-engineer/AUDIT_REPORT.md | Faaiz | paused | Approval only | UNKNOWN |
| PROF-06 [NEW] | PR 18: code PASS; launch NO-GO (blockers 5–8: live settings, deployed-version proof, consent/privacy, backup evidence) | EVIDENCE | qa/profit-os/pr18/REPORT.md; QA transcript | Engineering Lead / QA | blocked (launch) | Merge decision + blockers 5–8 | UNKNOWN |
| PROF-07 [NEW] | Prelaunch checklist (many NO-GO blocker IDs) | PLAN | qa/profit-os/prelaunch-checklist.md | QA | blocked | — | UNKNOWN |
| PROF-08 [NEW] | Draft PR 13 / web-director branch 149 commits ahead, unmerged | PLAN | audit-engineer/AUDIT_REPORT.md | Engineering Lead | unknown | **Missing:** current branch state. Next: Engineering Lead (read-only) | UNKNOWN |
| REM-01 | Remember (in development) | — | board; memory (no owner fact) | **UNKNOWN: no owner on record** | unknown | **Missing:** owner, scope, status. Repos exist (Website Ops: private repo; audit-engineer/remember, rem-*). Next: Faaiz names an owner | UNKNOWN |
| BT-01 | Bot Tracker live sync (every 30 min) | PLAN | OPERATIONS transcript | OPERATIONS → proposed Projects Mgr | **[v2 Δ] last run 29 Oct 8:02 PM IST (v25, HTTP 200). Enabled now: UNKNOWN** | **Missing:** routine list. Next: OPERATIONS | UNKNOWN |
| BT-02 | Projects Mgr cadence (hourly, 27 Oct; twice-daily proposal) | PLAN | ROUTINES-AND-SOCIAL; board | Projects Manager | blocked (Founder); hourly enabled-now UNKNOWN | Faaiz | UNKNOWN |

## 6. Credits / funding (CRED)
| ID | Title | Kind | Source | Owner | Status | Next action | Checkpoint |
|---|---|---|---|---|---|---|---|
| CRED-01 | Cloudflare for Startups (submitted, agent-reported) | EVIDENCE | WO-3 memo; CRM transcript ("Submitted, awaiting review") | OPERATIONS | active. Finance warns a rejection is likely and the card is auto-billed | Check the decision email | submitted 28 Oct |
| CRED-02 | MongoDB & AWS | PLAN | WO-3 memo; Finance transcript (MongoDB draft not started, at OPERATIONS' request) | Finance & Admin | blocked | WEB-11 + card | UNKNOWN |
| CRED-03 | Microsoft | PLAN | WO-3 memo | Finance & Admin | deferred | CRED-05 | UNKNOWN |
| CRED-04 | Google | PLAN | WO-3 memo | Finance & Admin | deferred | after the Profit OS launch | UNKNOWN |
| CRED-05 | Registration/GST/LinkedIn | PLAN | memo; memory | Faaiz | blocked | Founder | UNKNOWN |
| CRED-06 [NEW] | Tool-cost list (we-pay UNKNOWN) | EVIDENCE | finance/tool-costs.md | Finance & Admin | done (due 31 Oct, delivered early) | Faaiz to confirm actual billing | — |
| CRED-07 [NEW] | AWS/Google/Microsoft application drafts | EVIDENCE | Finance transcript | Finance & Admin | done (drafts; none submitted) | — | — |

## 7. Security (SEC)
| ID | Title | Kind | Source | Owner | Status | Next action | Checkpoint |
|---|---|---|---|---|---|---|---|
| SEC-01 | Move ops passwords to the vault | PLAN | terminal-audit/INVENTORY.md; INFRA.md | OPERATIONS | active (open) | with Faaiz | UNKNOWN |
| SEC-02 | Backup tarballs containing secret copies | PLAN | SUMMARY.md §E | Faaiz | blocked (deletion decision; memory: no permanent deletion without Founder) | Founder | UNKNOWN |
| SEC-03 | Secret folders locked 700/600 | EVIDENCE | terminal-audit; QA transcript | Eng Lead | done | — | 29 Oct |
| SEC-04 | Unusual Meta login notice | — | whatsapp-watch/state.md | Faaiz | unknown | **Missing:** account review. Next: Faaiz | UNKNOWN |
| SEC-05 [NEW] | Iotamine watch file stores a phone number in plain text (not copied here) | PLAN | wa-manager/iotamine_state.md | WhatsApp Manager | active (privacy hygiene) | Review retention | UNKNOWN |

## 8. Agents / handoffs (AGT)
| ID | Title | Kind | Source | Owner | Status | Next action | Checkpoint |
|---|---|---|---|---|---|---|---|
| AGT-01 | 8-agent core | PLAN | staff register | Alfred | blocked (Founder) | Faaiz | UNKNOWN |
| AGT-02 | Hide 5 merged bots; delete retired bots | PLAN | staff register ("Faaiz approved deleting 6", REPORTED) | Faaiz | blocked. **Conflict:** memory (29 Oct) says never delete permanently; deletions go as separate recommendations | Founder | UNKNOWN |
| AGT-03 | Work transfers (reels → social mgr; Bot Tracker → Projects Mgr; BD leads → Sales) | PLAN | staff register | OPERATIONS | unknown. Reels moot (SOC-11); BT still with OPERATIONS (BT-01) | **Missing:** ACKs. Next: Projects Mgr | UNKNOWN |
| AGT-04 | Knowledge summaries | EVIDENCE | **[v2 Δ]** directive-003/knowledge/ has 11 files (incl. engineering-lead, website-ops, figma-bro, all 29 Oct 1:34 PM). **Missing:** CRM Ops, Client Support, Research, Presentation Designer | each agent | active (partial) | those agents | UNKNOWN |
| AGT-05 | Order 002 briefings/WO list shows "NOT SENT" | — | board | Alfred | superseded → AGT-08 | — | — |
| AGT-06 | WO-4 combined pre-launch report | PLAN | knowledge/QA.md, website-ops.md, build-desk.md; fa-site/qa-wo4/REPORT.md (audit FAIL) | **[v2 Δ] QA (compiler)**; legal section to QA by 30 Oct 9 AM | active. **No combined report file found** | QA delivers it | **30 Oct 12:00 PM** |
| AGT-07 | New hierarchy | PLAN | t79u | Alfred | active → ARCH-01..03 | — | 30 Oct |
| AGT-08 [NEW] | **Stale Command Board** (projects-manager/command-board-status.md, 29 Oct 12:32 PM: WO NOT SENT, reels "scheduled", GitHub blocker) | — | file reviewed | Projects Manager | active (stale) → to be replaced by ARCH-04 | Refresh, or retire once the board exists | UNKNOWN |
| AGT-09 [NEW] | Presentation Designer: no task; asked Faaiz which deck first (unanswered) | PLAN | transcript | Presentation Designer | deferred (on demand) | — | — |
| AGT-10 [NEW] | Executive Assistant: daily brief blocked on a calendar connection | PLAN | transcript | — | paused (superseded by OPERATIONS) | — | — |
| AGT-11 [NEW] | Merged bots (Product Mgr, Paid Media, Customer Proof, Critiquito): intro messages only, no commitments | — | transcripts | — | superseded (merged) | — | — |
| AGT-12 [NEW] | Brand sheet (figma bro reported) | EVIDENCE | **CONFIRMED** /workspace/brand/BRAND_SHEET.md + brand_sheet.png (29 Oct 12:32 PM) | figma bro | done | — | — |
| AGT-13 [NEW] | figma bro fidelity checks P2/P6/P7 (P9 held) | EVIDENCE | directive-003/fidelity-figma-bro.md; transcript | figma bro | done | — | 29 Oct |
| AGT-14 [NEW] | figma bro legal-page layout | PLAN | AGENT-REGISTER | figma bro | paused (legal items paused) | — | UNKNOWN |

## 9. Infrastructure (INFRA)
| ID | Title | Kind | Status | Note |
|---|---|---|---|---|
| INFRA-01 | D: workspace | EVIDENCE | done | t71 |
| INFRA-02 | PC queue = Engineering Lead's mechanism | PLAN | active (idle, PID 10836) | → ARCH-05. Eng Lead transcript confirms holding |
| INFRA-03 | Job b79eab3b | EVIDENCE | done (PASS) | 30 Oct 7:05 AM |
| INFRA-04 | ChatGPT hourly follow-up | PLAN | paused | memory |
| INFRA-05 | Measured versions (Codex 0.165.0 vs earlier 0.166.0) | — | active (discrepancy open) | **Missing:** an explanation. Next: Faaiz |
| INFRA-06 | Codex/Claude "missing / install" | — | superseded → INFRA-05 | — |
| INFRA-07 | Shared online board | PLAN | blocked | → ARCH-04 |
| INFRA-08 | Cloud overflow | PLAN | deferred | → ARCH-06 |
| INFRA-09 | Eng Lead competing queue | — | cancelled → ARCH-05 | Eng Lead transcript |

## 10. Alfred routines (RT)
| ID | Routine | Status (enabled now) | Last run |
|---|---|---|---|
| RT-01 | Weekly Operational Health Review, Mon 10 AM | active (per Alfred) | never; next Mon 2 Nov 10 AM |
| RT-02 | OPERATIONS work check | paused | UNKNOWN |
| RT-03 | Team pending-tasks check | paused | UNKNOWN |
| RT-04 | Restructuring checkpoint | done (deleted) | final run, time UNKNOWN |
| RT-05 | Terminal checkpoint | done (deleted) | final run, time UNKNOWN |

## 11. Remaining UNKNOWNs: missing evidence → next role
WEB-13 build diff → Website Ops · WEB-15 secrets copy list → Alfred/Eng Lead · SOC-06 post history → social media manager · SOC-10 schedule/red-sun file → social media manager · WA-01/04/06 routine states → WhatsApp Manager · WA-02 pending draft → WhatsApp Manager · SALES-03 16 vs 34 rows → CRM Ops · PROF-08 branch state → Engineering Lead · REM-01 owner → Faaiz · BT-01/BT-02 enabled state → OPERATIONS / Projects Manager · AGT-03 ACKs → Projects Manager · SEC-04 → Faaiz · INFRA-05 → Faaiz · ARCH-04/06 owners → Faaiz/ChatGPT. Every checkpoint marked UNKNOWN has no date in any record.

## 12. Completed evidence index
WEB-02, WEB-03, SOC-01, SOC-09, SOC-11, WA-05 (draft), SALES-01, SALES-03 (with conflict), SALES-05, PROF-01, PROF-06, CRED-06, CRED-07, SEC-03, AGT-12, AGT-13, INFRA-01, INFRA-03, ARCH-05.

## 13. Source-coverage checklist
| Source | Status | Note |
|---|---|---|
| Transcripts: social mgr, Eng Lead, QA, Website Ops, Build Desk, Sales, CRM Ops, Projects Mgr, Finance, Client Support, figma bro, Research | reviewed (partial) | The latest ~30–55 messages each (tool output caps at ~47 KB). Older history not paged |
| Transcripts: Presentation Designer, Nightly Audit, Executive Assistant, Product Mgr, Paid Media, Customer Proof, Critiquito | reviewed (full) | Short histories |
| Transcript: Business Development Mgr | reviewed (partial) | Latest 50 of 317 messages |
| Transcripts: OPERATIONS, WhatsApp Mgr | reviewed (partial) | Latest ~55 of 2,433 and ~96 of 1,115 messages; earlier pages not read |
| Ops Support Team / Build Desk Team rooms | not reviewed | No room id was supplied |
| RecallMemory (5 topic queries) | reviewed | 34 facts searched; no Remember-owner or vault-owner fact found |
| alfred/** (register, SUMMARY, dispatch log, WEBSITE-BASELINE, ROUTINES-AND-SOCIAL, AGENT-REGISTER, INFRA, knowledge/ listing) | reviewed | backup/ tarballs not opened (they contain secrets) |
| terminal-audit/INVENTORY.md, fa-site/HANDOFF-LOG.md | reviewed | — |
| fa-site/qa-r14-perf/round3/* | reviewed (listing + reports via the log/transcripts) | — |
| research/*.md (6) | reviewed (headers/scope) | — |
| qa/profit-os (pr18 REPORT, prelaunch checklist, results), qa/terminal-setup | reviewed | — |
| profitos-deploy/*, audit-engineer/AUDIT_REPORT.md | reviewed (listing; audit via transcript summary) | ENV.md not opened (env content) |
| finance/tool-costs.md, WO-3 memo | reviewed | — |
| sales/qualification-summary.md, crm-export-prospects-v2.csv | reviewed | CSV: counts and columns only, no personal data |
| support/faq_v1.md, brand/ | reviewed | — |
| share/, wo1-checks/ | reviewed (listings) | — |
| Server-side routine lists (all agents) | unavailable | Not visible from the box |
| D:\FA-ai-Labs\operations live queue state | not reviewed | Out of scope this pass (read via parent chat only) |
| ChatGPT side / its board | unavailable | No access |

## 14. Open Founder decisions
1. Confirm v8 as the approved design. Close P6/P9 and round 3b as superseded by the freeze.
2. faailabs.com go-live/DNS/legal; GitHub push of the baseline.
3. Social stop: resume or not; YouTube; Made in India / red-sun reels.
4. Iotamine: confirm the watch stays paused and whether any reply is still wanted.
5. Agent hide/delete, given the no-deletion rule; 8-agent core; Remember owner.
6. Vault migration; backup tarballs; the stray `.secrets` copies.
7. Profit OS: PR 18 merge and blockers 5–8; model/brand choices.
8. Sales hold; registration/GST; credit applications and card.
9. Owners for the shared board and cloud overflow; budgets; Projects Mgr cadence; whether the Bot Tracker sync keeps running.
