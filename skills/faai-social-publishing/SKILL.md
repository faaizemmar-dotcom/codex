---
name: faai-social-publishing
description: Prepare and reconcile authorized Instagram publishing for FAAI Labs using verified account access, exact asset/caption versions, processing checks and durable publication receipts.
metadata:
  author: FAAI Labs
  version: "1.0.0"
---

# Controlled social publishing

Before a write, identify the client/account, platform, exact approved asset and caption version, destination/CTA, intended time/timezone and authorization. Confirm rights and accessibility review. A content calendar, draft or skill does not authorize publication.

1. Verify a callable authenticated connector for the actual account and selected login/API route. Instagram Login and Facebook Login have different requirements; Instagram Login does not grant ads access. Check professional account eligibility, required scopes/access level, current media constraints and rate limits in official documentation.
2. Validate the content packet and asset availability. Do not expose private URLs or secrets in a public asset. Preserve the approved version; substantive edits return to review.
3. Use the supported media creation/processing/publish flow for that format. Check container processing outcome before publishing. Record container/request IDs and publication ID/permalink with timestamps and account identity.
4. On timeout or missing response, query status and reconcile existing IDs before retrying. Do not create a second post merely because the first response was lost. A failed/unknown publication remains failed/unknown with an owner and next check.
5. Verify the delivered post against the packet using available read access. Record evidence, deviations and monitoring owner. Only then report publication; a submitted API call is not proof.

When access is missing, deliver a complete ready-to-review publishing packet and the precise connection requirement. Do not claim scheduling or publishing occurred. No unsolicited messages or campaign spending through this skill.

Official starting points, checked 2026-10-30; reverify for actual execution:
- https://www.postman.com/meta/instagram/folder/1z5vxzu/instagram-api-with-instagram-login
- https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api
