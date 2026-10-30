# FAAI Labs control repository

This is the coordination repository, not the final website source.

Read README.md, COORDINATOR.md, RUNBOOK.md, BRIDGE.md and evidence/PLAN-INVENTORY-REVIEW.md first. BOARD.md on GitHub main is the sole task authority. A checkout is only a snapshot. Use `node board.cjs show` to read current state and `node board.cjs op operation.json` to write with a content-SHA precondition. In cloud, use the existing GitHub connector when shell gh is blocked: fetch the live file and SHA, apply the current board-core.cjs to that state, update with that SHA, and verify the operation receipt. Never edit a stale board and push it over newer work. Code changes must exclude BOARD.md unless deliberately importing its current remote version.

ChatGPT heads coordination; Alfred handles operations; Grok agents own visual ideas/UI/UX/aesthetics. Codex and Claude Code implement technical work or approved Grok designs. Preserve the final FAAI Labs website at commit 850645359161c5224788c9a70bb4fd3e4bda6d8d. Never change/deploy it during workflow setup. Stopped social campaigns stay stopped. Permission gates stay unchanged.

Each execution needs an explicit ready task, claim token, command/brief identity, acceptance criteria and one executor. Reuse operation IDs on retries. Expired claims never auto-transfer; inspect the queue/cloud receipt and side effects before recovery. Do not assume an idle chat or stale heartbeat means a process stopped. Use the existing Acer queue through acer.cjs; never create a replacement queue or reinstall tools.

No secrets in this repository, prompts, logs or job specs. Use existing authenticated tools. No new spending or deployment from historical task records. Actor labels are accountability metadata, not authentication: GitHub access controls protect the board, and local tool permissions remain in force.

Run `node --test tests/*.test.cjs` for protocol changes. Record actual evidence and limitations. Never claim a cloud task is a permanent daemon or a local path is accessible from cloud. Existing hourly follow-up stays paused when external integration is blocked. The registered-profile bridge is the configured local transport; do not create additional timers or recursively spawn agents.

For client-service work read STUDIO.md and studio/agents.json. Canonical skills live in skills/; supported Codex project copies live in .agents/skills and Claude terminal copies in .claude/skills. Select relevant role skills, preserve the shared orchestration contract, and check actual host/client capabilities. `node studio.cjs plan BRIEF.json` and `packet ROLE BRIEF.json` prepare handoffs only; they do not authorize or execute tasks. Keep native copies synchronized with studio/sync-native.cjs. Cloud and Grok must receive and read the relevant files explicitly if their host does not discover these project directories.
