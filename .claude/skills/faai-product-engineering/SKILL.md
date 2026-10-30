---
name: faai-product-engineering
description: Implement FAAI Labs client apps and websites with Codex or Claude Code, translating approved Grok designs into secure, accessible, tested product journeys and reviewable releases.
metadata:
  author: FAAI Labs
  version: "1.0.0"
---

# App and website engineering

Require the client/task ID, repository and source revision, target platform, core journeys, acceptance and relevant approved Grok design reference. Read repository instructions and existing architecture first. Use the normal Codex/Claude terminal environment; this skill does not grant execution rights.

1. Trace each core journey through UI, API, data and external dependencies. Specify request/response contracts, validation, authorization, tenant boundaries, persistence and failure behavior before changing those boundaries.
2. Implement a small end-to-end slice. Reuse coherent existing components; do not impose a new framework for cosmetic reasons. Grok decides typography, composition, color, imagery and motion. If design evidence is missing, continue independent backend/testing work and request the design handoff through the head.
3. Cover loading, empty, invalid, error, success, permission-denied and relevant offline states. Check keyboard operation, focus, labels, contrast, reduced motion and representative viewport sizes. Do not hide failures behind optimistic success messages.
4. Validate authentication and object-level authorization server-side, isolate client/tenant data, avoid exposed secrets, parameterize data access and plan schema migration/rollback. Use synthetic fixtures where possible.
5. Test the highest-risk user journeys and changed contracts, including unauthorized access and external failure. Measure relevant performance using stated device/network conditions; report measured results rather than claiming universal speed. For public sites, verify indexability, metadata, canonical URLs, redirects and structured data where applicable; do not promise rankings.
6. Deliver a reviewable commit or patch, design-reference mapping, reproducible checks, known limitations, migration/configuration notes and release/rollback instructions. Release only within the task's existing authorization and normal gates.

Never alter or deploy the frozen FAAI Labs final website as part of studio setup. Never use permission-bypass CLI flags. A passing build alone is not acceptance; preserve unfinished requirements on the board.
