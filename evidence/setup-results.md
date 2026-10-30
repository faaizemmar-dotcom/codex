# Setup verification

Verified 30 October 2026. This file distinguishes tested components from continuing capability limits.

- Local queue and terminal tools were already installed; no reinstall or queue rewrite.
- Existing Grok-originated job b79eab3b-b1da-44a7-8451-0b03c8980985 passed 54 final-source hashes and review.
- Initial board import: 106 unique records, retaining all 100 inventory IDs and six AUD IDs.
- Twenty focused local tests passed: duplicate operation/dispatch, changed payload rejection, competing claims, expired claims, review evidence, stopped work, source preservation, lost-response reconciliation, receipt recovery, profile filtering, fresh requests after recovery, Grok approval/classification and Markdown round trip.
- SETUP-001: actual online board-to-Acer test; job 5bd02937-4f1c-4cd3-8e71-7bc5453c717a, output FAAI_BOARD_ACER_OK, exit 0, reviewed done. Repeating dispatch returned the same job.
- Alfred confirmed a live board read at 09:23+ IST and saved the canonical board, stable-ID protocol and role hierarchy in memory. He correctly distinguished the parent-reviewed job evidence from his own board read.
- Main cloud coordinator created successfully through the existing signed-in browser environment: https://chatgpt.com/local/01a18af6-788b-72b2-a76c-2e1d17c6505e. Earlier desktop creation calls gave no acknowledgment; the legacy CLI showed no selectable environment. Do not retry those creation requests.
- Cloud bootstrap: managed Linux x86_64, Node v24.19.0; connector-fetched control snapshot passed all 15 tests then present. Existing cloud checkout was stale at fd40839b7d0a94d9f042641bd690ea39428fc793; shell cloning reported unreachable proxy and gh reported EPERM. Existing GitHub connector read and conditional write succeeded without gate changes. Cloud note cloud-bootstrap-ack-v1 was verified at commit d7a01be33abb9c68cce44f6d44473312a6bf47f1.
- SETUP-003: cloud coordinator originated intake, ready and request_execution operations for the pinned verify-workflow profile. The independent local bridge consumed them and submitted queue job a63e47af-60f9-48a7-b205-b94b25c163dc. It printed FAAI_CLOUD_BOARD_ACER_OK, exited 0 and passed parent review. Exactly one matching queue record exists. A real GitHub response timeout during start acknowledgment was reconciled to the existing completed job without re-execution; the actual receipt was then attached to the board.
- Local bridge runs hidden, starts at user sign-in, and only accepts explicitly submitted registered profile digests. It leaves ready requests untouched while Acer is busy. Three consecutive transport/worker failures stop it with a blocked heartbeat, requiring inspection before restart. No public port or copied credentials.
- Website remains frozen; permission gates unchanged; hourly automation remains paused.

## Continuing limits
The cloud coordinator runs when invoked; it is not a permanent reasoning daemon. Cloud-to-Alfred messages still require the local head's supported app interaction. Future client jobs require a scoped local command profile and explicit task submission; the only bootstrap profile is the harmless verification job. Automatic cloud overflow selection is not installed: the head chooses eligible cloud work under the same single-claim protocol. Older history/team-room/routine coverage and owner/evidence disputes remain AUD-01–03 and AUD-05. No claim of exhaustive historical completeness is made.
