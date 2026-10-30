# FAAI Labs Coordination Implementation Plan

> **For agentic workers:** Use the host's available task-by-task implementation workflow. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Establish a shared online task register with safe explicit handoffs to existing execution tools.

**Architecture:** One private GitHub BOARD.md contains the human view and canonical structured state. SHA-conditional writes serialize changes; durable operation IDs and attempt tokens prevent duplicate work. An Acer adapter wraps the existing queue without replacing it.

**Tech Stack:** Installed Node.js, GitHub CLI, Git, existing queue.cjs, Codex Cloud tools.

## Global Constraints
Keep the final website frozen, existing gates unchanged, stopped campaigns stopped and hourly monitoring paused. Grok owns visual decisions. Do not copy secrets or claim unsupported background orchestration. Full history coverage remains open.

### Task 1: Authoritative register and transition protocol
Files: board-core.cjs, board.cjs, seed.cjs, BOARD.md, tests/board.test.cjs, AGENTS.md, README.md, evidence/.
Consumes sanitized inventory plus founder corrections; produces board state and a CLI accepting an operation JSON file. State transitions require stable IDs, evidence and active attempt tokens; operation-key reuse with a changed payload fails. stdout returns JSON, stderr reports errors with nonzero exit; failed mutation leaves the online record unchanged. Writes must preserve raw source text separately.
- [x] Add failing tests for duplicate intake, conflicting claims, stale claims, evidence gates, cancelled tasks and repeated operations.
- [x] Implement pure transitions and Markdown round trip; test all 106 seeded unique IDs.
- [x] Implement GitHub content-SHA writes with at most four conflict retries; uncertain writes are reread by operation ID, never blindly repeated.
- [x] Run tests, commit explicit files, publish to existing private control repository and verify live read/update.

### Task 2: Explicit Acer handoff and recovery
Files: acer.cjs, tests/acer.test.cjs, RUNBOOK.md.
Consumes task ID, owner, explicit operation ID and existing queue job spec; produces one claim and one queue job receipt. Command digest and attempt token are pinned. Use a per-adapter exclusive lock and search queue receipts before adding. Do not execute any inventory item by default. Reconciliation can record needs_review/failed/interrupted but cannot auto-approve results. Stale lock removal is manual after process verification.
- [x] Test lost-response replay and command changes produce no duplicate, and failed claim produces no local submission.
- [x] Implement adapter with injected transport for isolated tests; do not edit queue.cjs.
- [x] Run a harmless explicit online-to-Acer test and its repeated dispatch; review evidence and retain receipts.

### Task 3: Cloud coordinator and Alfred adoption
Files: COORDINATOR.md, evidence/setup-results.md.
Consumes verified board URL, current roles and cloud environment. Produces one cloud coordinator request with a recorded task ID or precise external blocker, and an Alfred handoff acknowledgement where supported. Reconcile existing cloud tasks before retrying creation. Never substitute a local chat and call it cloud.
- [x] Check cloud task list, create once through supported interface, wait for a real status, then verify its board understanding.
- [x] Send Alfred the board URL and explicit intake/dispatch protocol; record actual acknowledgement, not merely delivery.
- [x] Record tested capabilities and remaining external blockers; leave paused automation paused.

Implementation choices: repository board avoids a new vendor; writes require current authenticated GitHub access; claims never auto-steal; notifications occur only on meaningful changes. No unresolved product decision blocks these bounded deliverables. Missing external access remains a capability blocker rather than an invented configuration choice.

