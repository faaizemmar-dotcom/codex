# DEMO-001 independent browser QA — 30 October 2026

Reviewer: ChatGPT head, actual desktop Chrome against 127.0.0.1:4173. Implementation executor: Codex CLI, v3 queue job 4e83a489-ab41-4d11-ae0c-b68d97fa7ca0. All contacts fictional. No final website access, public deployment, paid call, or outbound client communication.

## Finding and correction
The v2 suite passed 32 tests, but Chrome exposed duplicate source IDs: form label/error targeting hit the toolbar. Build review failed and the stopped attempt was reconciled before v3. Codex corrected form IDs to enquiry-*, retained names/payloads, improved the DOM harness and added two regressions. Parent independently ran the final 34 tests: 34 passed, 0 failed/skipped. Chrome recheck found no duplicate connected IDs. Source-only invalid submission focused enquiry-source with aria-invalid=true and aria-describedby=enquiry-source-error; toolbar source had no invalid attribute.

| Acceptance | Actual independent evidence | Result |
|---|---|---|
| A1 | Initial Chrome six records, two each status, synthetic names and @example.invalid, UTC dates; reset reconfirmed fixtures | PASS |
| A2 | Empty form shows required errors and focuses name; added Test Person Golf/demo-007; corrected source-only focus and label at 320px | PASS |
| A3 | Resubmitted whitespace-normalized demo-007 after status/time change: count remains 7, Already recorded notice. Changed name: explicit stored/submitted conflict; no overwrite | PASS |
| A4 | Search golf AND Instagram AND Contacted: Showing 1 of 7 while global counts 2/3/2. No-match empty state and Clear filters. Alpha New to Contacted to Booked; terminal controls disabled. Reload preserved Booked and selected record | PASS |
| A5 | Detail states Template preview—not AI-generated; not sent. Copy text produced exact Booked template on clipboard. Source has no outbound calls; assets only local app/style and server CSP connect-src none | PASS |
| A6 | Golf first failure effects0; lost-ack retry effects1/unknown; reload kept unknown; same sync:demo-007 retry reconciled with effects1. Enter on completed focused button left attempts/effects unchanged. Separate Alpha ordinary failure/retry success effects1, repeated Enter no-op | PASS |
| A7 | Actual downloaded northstar-enquiries.csv copied to evidence/browser-export.csv: exact header and one Golf row. Automated formula/quotes/newline tests pass. Reset Cancel retained 7 records/focus reset; confirmed reset restored 6 and cleared ledger | PASS |
| A8 | Actual 1280x900,390x844,320x740 viewport checks. document scrollWidth==clientWidth:1265,375,305 respectively (scrollbar excluded). Mobile detail/back, list End then Enter selected Alpha and focused Back; Back returned focus to option. Invalid form focus, reset focus, sync focus and associated labels checked | PASS browser; Grok review pending |
| A9 | README/DELIVERY/results/TAP and evidence produced; source bookkeeping by parent and recipient handoff follow | Pending final handoff |

Screenshots: browser-desktop.png, browser-recovery.png, browser-mobile-390.png, browser-mobile-320-validation.png, browser-mobile-conflict.png. CSV: browser-export.csv. Independent tests: parent-tests.tap.

## Evidence limits
Storage rejection/corruption, copy fallback and reset during in-flight operation were tested with injected storage/DOM doubles, not forced in live Chrome. No full screen-reader or cross-browser certification. App is a single-tab local prototype; no auth/shared backend/provider integration. Mock ledger does not prove a real provider exactly-once guarantee. Download event watcher timed out, but the actual 162-byte file was verified in Downloads and copied; export success is based on the file, not the watcher. Screenshots show views, not all off-screen content. Browser was restored to six fixtures after testing.

## Security boundary
Codex used normal --sandbox workspace-write only in the sample worktree. Its Git operation was refused because worktree metadata resides in the Northstar repository outside that directory; it did not widen access or retry a bypass. Parent performs separately authorized sample repository bookkeeping after executor stopped. Global security settings unchanged. Preview binds only 127.0.0.1; no credentials, external assets, new dependencies or spending.
