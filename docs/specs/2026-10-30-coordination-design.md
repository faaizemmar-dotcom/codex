# FAAI Labs coordination design

The founder's latest instruction authorizes completion of the setup without another approval round. Existing restrictions on the final website, permission gates, cancelled work and paused follow-ups remain in force.

Use the existing private faaizemmar-dotcom/codex repository as the shared online board. BOARD.md is the single authoritative record: readable task tables followed by the structured record in the same file. Updates use GitHub's content SHA as a compare-and-swap precondition; conflict retries always reread current state. Operation IDs make repeated requests return the original result. Never use a stale local board to authorize execution.

ChatGPT owns priorities, assignment and final review. Alfred accepts briefs and coordinates Grok agents. Grok owns all aesthetic decisions. Codex CLI and Claude Code execute scoped technical jobs through the existing Acer queue. Both entry points must use the same task ID and board protocol. The online board is an internal operations record, not a new website or visual redesign.

States: captured, ready, claimed, running, needs_review, done; blocked, failed, interrupted; paused, cancelled, superseded. Imported reports preserve their original status and provenance and are not executable until explicitly readied. One live attempt per task has a unique token, executor, heartbeat and lease. Expiry blocks further execution; it never silently transfers ownership. Reassignment requires evidence that the previous execution stopped and its side effects were reconciled. Completion requires acceptance evidence and reviewer identity.

An Acer adapter submits only explicitly selected ready tasks. It obtains the board claim first, pins the exact command digest, uses an exclusive local dispatch lock, and searches the existing queue for the attempt token before adding a job. A lost response is reconciled through the same operation ID and queue token, not by resubmitting an unknown command. Queue code is unchanged. A command exit of zero moves to needs_review, not done. Failed or uncertain external effects never automatically retry.

Cloud overflow is selected explicitly only when eligible; a running Acer attempt cannot be moved to cloud. The supported Codex Cloud task creation interface supplies the cloud coordinator. Cloud tasks are bounded runs, not a perpetual daemon. Automatic cross-chat routing is not claimed without a supported tested channel. If cloud provisioning or board access is unavailable, record the exact blocker and leave the local queue usable. Existing hourly monitoring stays paused.

No new paid service, token copying, public listener, permission bypass, website deployment, or activation of historical campaigns is part of this design. The 100 inventory entries and six coverage gaps remain traceable; no claim of exhaustive history coverage is made.

Acceptance: preserve all IDs and stopped statuses; two competing claims produce one winner; repeated operation and dispatch create one execution; stale attempts cannot continue or steal; completed work requires evidence; actual online board updates and an Acer round trip pass. Cloud creation and its supported access must be separately evidenced.
