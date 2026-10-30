---
name: faai-growth-measurement
description: Measure FAAI Labs client marketing and operational outcomes using reconciled sources, defined denominators, attribution limits, funnel quality and actionable experiments.
metadata:
  author: FAAI Labs
  version: "1.0.0"
---

# Measurement and decisions

Start with the decision the report supports, named client/account, date window/timezone, currency and source access. Define the business outcome and its event/CRM mapping. Keep organic, paid and operational measurements separate until a justified reconciliation.

1. Create a metric dictionary: name, formula, denominator, source, filtering, aggregation, attribution window and freshness. Missing or unavailable values stay unavailable, never zero. Avoid combining unique reach across overlapping audiences as if additive.
2. Reconcile record counts, spend/revenue totals, duplicates, time boundaries and conversion/event definitions. Record adjustments and discrepancies. Protect personal data; use aggregate outputs where possible.
3. For paid media, CTR = clicks/impressions; CPC = spend/clicks; CPM = 1000*spend/impressions; CPA = spend/defined acquisitions; ROAS = attributed revenue/spend. State the click/acquisition type and return undefined for zero denominators. ROAS is not profit.
4. For organic, select available reach/viewing/retention, saves/shares and qualified inquiry measures tied to the hypothesis. Verify the current API's metrics and scopes instead of assuming old fields still exist. Link inquiries to qualified leads, bookings and revenue only with evidence.
5. Compare like windows and cohorts, report sample size and uncertainty, and flag seasonality/tracking changes. Observed attribution is not causal lift. Use a suitable controlled test when the decision needs an incremental effect.
6. End with one evidence-based decision, expected tradeoff, next experiment and owner. A dashboard without a decision is not the deliverable.

Deliver source/version references, metric definitions, reconciled results, limitations and a decision log. If account access is absent, supply the measurement specification and label example figures synthetic. Do not imply unavailable client reporting is connected.
