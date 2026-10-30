# Independent sample acceptance run

Status: pending implementation. Record actual outcomes and source/design identities in QA-RESULTS.md; this checklist is not a pass report.

1. Fresh browser: six synthetic fixtures, 2/2/2 statuses, visible demo warning, explicit UTC, all required fields.
2. Empty add submit: useful associated errors, focus first invalid, unchanged count. Add demo-007 with Test Person Golf / golf@example.invalid / Wheel Basics / Email. Observe New and total 7.
3. Resubmit identical event and normalized fields: total stays 7. Change name with same ID: explicit conflict, stored record unchanged. Plain-text markup payload cannot render HTML.
4. Search and source/status filters intersect; visible count differs from global totals. Advance New to Contacted to Booked, terminal control; refresh preserves outcome.
5. Preview exact unsent/template label; no send action. Source inspection confirms no remote requests/assets.
6. Mock sync fails, stable operation ID and log visible; refresh then retry. Exercise lost acknowledgement mode, refresh/reconcile, success effect exactly one; repeat cannot duplicate effect.
7. Export filtered visible rows, verify fixed CSV header and escaping through meaningful unit tests. Reset cancel preserves state; confirmed reset restores exactly six and clears ledger, focus restored.
8. Desktop, 390px and design-required 320px: screenshots, no horizontal overflow, keyboard list/add/validation/back/reset/retry flows, correct labels/focus, measured contrast.
9. Storage failure/corruption/unsupported version: meaningful automated injected-storage tests prove no false durable success or silent destructive reset. Browser checks only through app-supported UI; report automated-only coverage separately.
10. Confirm delivery archive contains runnable source, design approval, README, acceptance matrix, tests, known limitations and reset/rollback instructions. Request Grok QA actual independent review and Alfred/Client Support handoff acknowledgement.

Workflow evidence: stable stage IDs, one pinned queue command/attempt, a real Codex execution receipt, duplicate dispatch reconciliation without second queue job, independent reviews, and complete source provenance. No public client delivery or production account actions.
