# DEMO-001 — Northstar Ceramics enquiry desk

Fictional sample client; every contact, enquiry and business number is synthetic. Founder authorized a full workflow test on 30 October 2026. Budget: zero additional spending. This is a local prototype delivery, not a production launch or a claim of real business impact.

## Business brief

Northstar Ceramics runs small pottery workshops. Enquiries arrive through several channels and staff lose track of who needs a reply. The pilot creates one local desk to review enquiries, record status and preview a follow-up without sending it. The current missed-enquiry rate is unknown; the test measures correctness on fixtures, not invented time/revenue savings.

## Deliverable

A dependency-free local web app using HTML/CSS/JavaScript and an existing Node runtime, plus tests and a client-readable handover. Serve only on 127.0.0.1. No external assets, analytics, external APIs, packages, paid models, production accounts or public deployment. Use existing installed tools only. Data stays in the demo browser's local storage. A clearly visible demo label and reset-demo-data action distinguish it from a real client system.

## Acceptance contract

| ID | Requirement | Required evidence |
|---|---|---|
| A1 | Show six clearly synthetic enquiries with name, workshop, source, received time and status; no real personal data | Initial browser screen and fixture check |
| A2 | Add an enquiry with required name/contact/workshop/source and a stable event ID; invalid inputs show useful errors without adding a record | Positive and invalid-input browser checks |
| A3 | Repeating the same event ID never creates a second record; a changed payload with that same ID gives an explicit conflict | Pure logic tests and browser duplicate test |
| A4 | Filter/search, move New → Contacted → Booked, display correct counts, and persist changes across refresh | Browser journey and metrics tests |
| A5 | Show a deterministic follow-up draft labelled 'Template preview — not AI-generated; not sent'; no send action or network call | Selected enquiry detail and source inspection |
| A6 | Simulate a failed synthetic CRM sync, expose its failed state/log, retry that same operation to one success, and prevent duplicate successful effects | Failure/retry/repeated-retry tests plus browser evidence |
| A7 | Export the visible enquiries as CSV with spreadsheet-formula escaping; reset requires clear confirmation and restores exactly the seed data | Export test and browser reset check |
| A8 | Follow Grok's approved visual specification; work at 390px and desktop without horizontal overflow; usable keyboard focus and associated form labels | Design trace, desktop/mobile screenshots and keyboard check |
| A9 | Deliver source commit, reproducible test command, local run instructions, requirement-to-evidence matrix, known limitations and rollback/reset steps | Delivery folder and final review |

## Ownership and handoffs

ChatGPT: brief, live board, acceptance and final delivery decision. Alfred: internal delegation, concrete artifacts/receipts and final client-success handover. Grok creative owner: original visual/interaction specification for this sample only; QA reviews against it. Codex CLI: actual implementation through one explicit claim on the existing Acer queue, after Grok design acceptance. Main Cloud Coordinator: bounded brief review and later registered-profile submission if supported. No second implementation or queue is allowed.

Stable linked stages: DEMO-001 (overall delivery), DEMO-001-DESIGN, DEMO-001-BUILD, DEMO-001-QA, DEMO-001-HANDOFF. All evidence must name the stage and version. Unknown outcomes are reconciled before retry. All requirements A1–A9 need actual evidence; missing checks stay visible.

## Protected boundaries

Do not read or modify the final FAAI website repo/worktree, publish anything, contact clients, send email/WhatsApp, launch ads, change permissions, copy credentials or activate paid services. Existing signed-in tools may be inspected separately for read-only capability verification; do not connect them to this fictional project. Existing stopped campaigns and paused follow-up stay stopped. Use normal Codex permission gates; report exact failures.

## Artifact locations

Client pack: D:\FA-ai-Labs\clients\northstar-ceramics-demo
Repository: D:\FA-ai-Labs\repos\northstar-ceramics-demo
Implementation worktree: D:\FA-ai-Labs\worktrees\northstar-ceramics-demo-implementation
Control evidence: D:\FA-ai-Labs\control\evidence\demo-001

Grok handoff must include a concise, complete DESIGN.md: layout hierarchy, tokens, typography using system fonts, desktop/mobile behavior, all form/list/detail/error/empty/failure/success states, accessibility and acceptance. No image-generation credits or external licensed assets. Deliver the actual content through Alfred, not merely a path inaccessible from Windows.
