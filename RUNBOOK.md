# Intake, execution and recovery

The authoritative board is https://github.com/faaizemmar-dotcom/codex/blob/main/BOARD.md. Both entry agents use it. Source decisions and raw inventory are in evidence/. Closed history is preserved.

## Record a brief
Write a UTF-8 JSON operation file, then run `node board.cjs op file.json`. Every operation includes `opId`, `actor`, `type`, `taskId`. IDs remain stable across retries; reusing an opId with changed data fails. Do not put secrets in the operation.

Intake adds `title`, `source`, `owner`, `workKind` (`technical`, `visual`, or `approved-design`) and a checkpoint. `ready` requires explicit `authorization`, `acceptance`, `nextAction`. Merely importing an old plan does not authorize it. Terminal failures and blocked intake remain visible. Paused work requires a specific resume authorization. Cancelled/superseded work requires a successor record and fresh scope, never silent reactivation.

For an already-produced artifact or a documented decision, `submit_evidence` records concrete proof and moves captured/ready/blocked to needs_review. A separate `review` records the reviewer, evidence and passed boolean. This avoids fabricating an execution receipt for documentation work.

## Acer execution
Use the existing D:\FA-ai-Labs\operations\tools.json executables and queue-compatible job spec: title, owner, absolute cwd, absolute executable, string args array, acceptance, timeoutSeconds. For Codex/Claude use their normal CLI permission settings and scoped prompts; never add permission-bypass flags. Capture the reviewed scope before submitting any business task.

`node acer.cjs dispatch TASK-ID SPEC.json stable-operation-id ChatGPT`

The adapter obtains the online claim before enqueueing, pins the entire spec digest and writes the queue attempt token. Repeating the exact command reuses the receipt. The dispatch lock prevents simultaneous local submissions. If the online write outcome is unknown, rerun with the SAME operation ID; do not invent a new ID. Direct queue additions remain possible for previously authorized standalone jobs, but are outside shared-board deduplication and must not duplicate a board-managed task.

`node acer.cjs reconcile TASK-ID` records the terminal result and renews a still-live running attempt. Use it while supervising an explicitly submitted job, then review the output/log before `node acer.cjs review TASK-ID "evidence"`. A zero exit is only needs_review. Long jobs require heartbeat reconciliation before their 30-minute claim expires; no always-on board monitor is installed.

## Recovery
Do not transfer an expired claim. Its existing local process may still be running; lease expiry prevents further adapter submission but does not kill commands already accepted by the existing queue. Check queue jobs, process identity and logs. Stop/reconcile queued work and running children before asserting previousStopped. Never infer this from chat inactivity.

If board-dispatch.lock exists, inspect its PID and the matching board attempt/queue receipt. Remove that specific lock only after confirming no dispatcher is active. Never remove the queue worker lock while its worker is alive. Use the queue's existing `recover` procedure only after its checks and inspection of uncertain side effects; then Start-Worker.ps1 if needed. No automatic replay of failures.

Board recovery operation: `type: recover`, `previousStopped: true`, and concrete `evidence`, followed by a separately authorized ready operation. Keep the historical receipt; the next attempt gets a fresh token. A missing cloud receipt or unknown external side effect is a blocker, not permission to retry.

After recovery, ready archives the old execution request; a new request_execution with a fresh operation ID is required. Imported unclassified work must explicitly set workKind when readied. approved-design implementation additionally requires the Grok designApproval reference.

## Cloud overflow
Choose cloud only for eligible work with repository access and no dependency on unavailable local resources. Claim it once on the same board; never redirect an active Acer attempt. Supported Codex Cloud creation produces its own task ID/URL, which must be stored as the receipt. An unanswered request has unknown outcome: list cloud tasks before retrying. Do not silently fall back to another provider, local chat, paid service or elevated permissions.

## Board maintenance
The board CLI uses GitHub's content SHA to reject stale writes and reconciles operation receipts after ambiguous responses. Actor names are not security identities. Keep repository access restricted. Do not force-push the board or update it from an old checkout. At 900KB the tool stops writes and requests a deliberate history archive preserving all operation receipts; do not delete receipts to get under the limit.

BRIDGE.md describes the verified cloud-board-Acer transport for explicitly submitted registered profiles. There is no automatic chat-message ingestion, cloud-to-Alfred messaging or hourly AI task monitor. Existing hourly follow-up stays paused. Uncertain cloud creation is no longer the blocker: the canonical browser-created coordinator is linked from README.md.
