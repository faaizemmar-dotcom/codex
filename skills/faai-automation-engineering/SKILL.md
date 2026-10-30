---
name: faai-automation-engineering
description: Build and recover FAAI Labs client API, webhook and business automations with explicit event contracts, idempotency, bounded retries, reconciliation and observable failures.
metadata:
  author: FAAI Labs
  version: "1.0.0"
---

# Reliable automation

Obtain the process brief, system owners, authorized environments, event samples, API documentation, expected volume and acceptance. Verify callable integrations and scopes; a connector name in a plan is not a working connection.

1. Define trigger, schema, stable event/business key, validation, destination mapping and terminal outcomes. Authenticate webhooks using the provider's supported signature and replay controls. Keep credentials in the existing approved secret mechanism, never prompts or job specifications.
2. Separate receipt, validation, deduplication, side effect and acknowledgment. Persist the idempotency key and external receipt. Handle duplicate delivery and concurrent processing deliberately; do not promise exactly-once behavior across systems without proof.
3. Classify failures. Retry only documented transient failures with bounded backoff/jitter and rate-limit handling. Invalid data and permission failures need correction. A timeout after a write is an unknown outcome: query by external ID/idempotency key before another write.
4. Provide observable status and actionable failure records, excluding sensitive payloads. Record attempt count, correlation ID, timestamp, owner and recovery action. Set escalation thresholds from the client agreement, not invented service guarantees.
5. Test a successful event, duplicate, concurrent duplicate, malformed payload, expired authorization, rate limit, downstream outage and uncertain write response. Prove replay does not duplicate the business effect where supported; state any remaining limitation.
6. Handoff the workflow/version, mapping, measured outcome, synthetic test evidence, failure queue/reconciliation procedure, disable switch and responsible support owner.

Use the existing studio queue only for explicitly submitted studio jobs. Do not turn a client workflow into another unrestricted local command dispatcher. On interruption, inspect receipts before retrying. Production activation and customer messaging require their actual scoped authorization; an approved design is not activation evidence.
