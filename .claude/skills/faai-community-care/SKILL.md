---
name: faai-community-care
description: Triage Instagram and client-support conversations for FAAI Labs using verified inbound context, approved knowledge, qualified-lead handoffs and explicit escalation boundaries.
metadata:
  author: FAAI Labs
  version: "1.0.0"
---

# Community and inbound support

Identify client, account/channel, conversation/recipient and actual authorized communication scope. Read the inbound context and approved knowledge before drafting. Preserve privacy and client separation.

1. Classify: general question, purchase intent, support issue, complaint, abuse/spam or sensitive escalation. Capture a short factual summary and urgency based on the situation, not invented response-time guarantees.
2. Answer from current approved product/service facts. Do not invent prices, availability, refund commitments, technical certainty or promised delivery dates. Acknowledge missing information and route to the accountable owner.
3. For leads, collect only information needed for the requested next step. Record source, interest, qualification evidence and consent/preferences where relevant. Handoff to CRM/sales with one owner and checkpoint; avoid duplicate records.
4. Before sending, verify the actual channel capability and platform's current permitted messaging window/conditions. Meta's documented Instagram Send API requires prior inbound contact; this is not a cold-DM mechanism. Do not bulk-message or treat follower lists as permission.
5. Preserve message/recipient IDs and send result. Reconcile unknown outcomes before retrying. Where sending is unavailable or out of scope, deliver a labelled draft instead of claiming a response was sent.
6. Escalate consequential complaints, sensitive personal data, contractual decisions and unresolved failures with the context and proposed next action. Do not silently close the conversation because it was handed off.

Deliver response or draft, classification, evidence source, remaining issue, assigned owner and next checkpoint. External communication authorization must come from the actual task, not this skill.

Official reference: https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api (checked 2026-10-30; verify current messaging conditions before integration release).
