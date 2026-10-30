---
name: faai-quality-release
description: Review FAAI Labs apps, automations, AI systems and content against task acceptance with independent evidence, security/accessibility checks and scoped release/rollback decisions.
metadata:
  author: FAAI Labs
  version: "1.0.0"
---

# Quality and release review

Read the task, acceptance, source revision, change set, approved design/content reference and execution evidence. Match checks to the actual risk; do not add ceremonial tests for trivial reversible edits. The implementer cannot treat their own success claim as independent acceptance.

1. Trace every acceptance item to an artifact or reproducible observation. Identify unchecked requirements explicitly. Check failure paths as well as the happy path and compare delivered visuals to the approved Grok version.
2. For software, inspect critical journeys, server-side authorization, tenant isolation, input handling, secret exposure and dependencies relevant to the change. Check accessibility and representative device/network conditions. Prioritize exploitable or user-impacting findings over style.
3. For automation, verify duplicate delivery, partial failure and unknown outcome recovery. For AI, examine held-out evaluation results and consequential failure examples. For marketing/content, verify claims, destination, rights, account/version and measurement readiness.
4. Record each finding with severity, reproduction/evidence, affected acceptance and owner. Retest material fixes. Distinguish passed, failed, blocked and not applicable; do not turn missing access into a pass.
5. A release decision includes authorized scope, exact version, migration/configuration needs, rollback and post-release smoke checks. Preserve normal deployment and tool gates. Protect the frozen FAAI website during workflow setup.
6. Report acceptance outcome and residual limitations to ChatGPT. Move work to done only with the existing board review operation and evidence; retain blocked/follow-up items.

Deliver a concise acceptance matrix, checks/results, findings, release recommendation and next owner. If no deployment was performed, say so. A zero exit code or approved plan is not proof of a working production service.
