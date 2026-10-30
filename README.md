# FAAI Labs — Operations Home

**[Open the shared task board](BOARD.md)** · **[Main cloud coordinator](https://chatgpt.com/local/01a18af6-788b-72b2-a76c-2e1d17c6505e)** · [Execution bridge](BRIDGE.md) · [Execution and recovery](RUNBOOK.md)

**[Studio roles and skill packages](STUDIO.md)** cover app/web development, automation, AI solutions, Instagram organic, Meta paid growth and client delivery. Use the existing team with role-specific instructions and explicit capability checks.

Assign work through ChatGPT Work or Alfred. ChatGPT owns priorities and final review. Alfred coordinates Grok; Grok creates the visual direction. Codex CLI and Claude Code perform technical execution on the Acer. Eligible cloud work uses a separately claimed Codex Cloud task.

The board preserves 100 imported commitments and six coverage follow-ups. Imported completion claims are labelled as reports. Paused/cancelled work remains stopped. New live setup tests are recorded separately.

The shared board is a private GitHub document with an atomic structured record, readable from your phone or MacBook when signed in. It is not a custom website. Use the supported command tools to update it safely; normal chat messages are not automatically synchronized without an agent recording them.

```text
node board.cjs show
node board.cjs show AUD-06
node board.cjs op operation.json
node acer.cjs dispatch TASK-ID job-spec.json stable-dispatch-id ChatGPT
node acer.cjs reconcile TASK-ID
node acer.cjs review TASK-ID "Independent verification evidence"
```

Existing GitHub authentication is required for updates. No new token or subscription is needed on the configured Acer. Cloud access must be verified in the actual cloud run.

No business task is automatically dispatched merely because it is on the board. An explicitly submitted, digest-pinned local profile can be delivered automatically by the bridge; see BRIDGE.md. The existing final website stays frozen. The previous hourly follow-up remains paused. See evidence/setup-results.md for verified capabilities and exact remaining blockers.
