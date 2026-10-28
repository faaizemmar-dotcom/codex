---
title: "What does Google Messages need from Google Play services to provision and use RCS, and can microG supply all of it on a locked-bootloader device?"
type: design
created: 2026-10-28
updated: 2026-10-28
tags: [android, microg, rcs, google-messages, reverse-engineering, interoperability]
status: draft
author: mixed
---

# RCS in Google Messages on microG

Target: microg/GmsCore#2994 (bounty). It requires a fix in microG, AOSP or permissions,
working on a locked bootloader, with no root or Magisk. Full payout requires recent
Messages versions; a fix tied to a single older version earns half.

## Research Question

Which Google Play services (GMS) interfaces does a pinned, known-working build of Google
Messages call on its RCS path, from enabling chat features through provisioning,
messaging, iPhone interop and end-to-end encryption? Which of those interfaces are
missing, stubbed, or behaving differently in microG GmsCore? And once the gaps are
closed, does Google's Jibe backend accept a microG client, or does it reject it on the
server side?

Testable hypotheses:

- **H1 (client sufficiency):** On the client side, the mandatory path needs only
  Constellation (phone number verification), Asterism (RCS consent), an IID/FCM token,
  and DroidGuard as microG already runs it. *Rejected* if the static analysis finds a
  mandatory Play Protect certification, GMS signature or version check, or Play
  Integrity API call that microG cannot satisfy and that has no fallback.
- **H2 (verification route):** The Constellation client offers a known set of
  phone-number verification routes (TS.43 entitlement, outgoing SMS, flash call,
  Google-mediated SMS) with identifiable selection logic. Phase 1 lists them and names
  the route most plausible for a Jio line hosted on Jibe.
- **H3 (server acceptance):** With H1's interfaces implemented, Jibe provisions the
  microG client ("Status: Connected"). *Rejected* if a complete client is still refused,
  for example over its DroidGuard/attestation token. That outcome would be strong
  evidence of server-side gating that no client code can fix.
- **H4 (feature parity):** Once H3 holds, the following work with no further GMS
  changes: 1:1 and group RCS, RCS with iPhone (Universal Profile via Jibe), and E2EE
  (Signal-based between Messages users; MLS cross-platform where Google has rolled it
  out). *Rejected* if any of them needs a further GMS interface.

## Relevance / State of the Field (brief)

RCS on Android effectively runs through Google Messages and Jibe. Without GMS it either
shows "RCS chats aren't available for this device" or stalls at "Setting up…". Around
ten PRs on #2994 claim fixes. The most substantial is opstic's pair, #3359 (Constellation,
TS.43 path only) and #3360 (Asterism). The maintainer asked for them to be restructured
into an API module plus a `-core` module, with `@file:RequiresApi(26)`. Neither is
merged, and no PR has published an end-to-end device result. The maintainer closes
untested, AI-generated PRs (#3683 was labelled "AI slop"). The missing piece is a
mapping of what Messages actually needs, grounded in evidence and checked against what
microG has. Device-validated code would then follow from that mapping.

## Method

Four phases. Each one gates the next.

1. **Static recon (H1, H2; groundwork for H3 and H4).**
   - Pull the working APKs from the reference device with adb, no root needed
     (`pm path`, then `adb pull`): Google Messages, GMS, and Carrier Services if
     installed. Record each version code and SHA-256.
   - Add one newer Messages build to check that the findings hold across versions.
   - Decompile with jadx and apktool. Anchor the search on identifiers that R8
     obfuscation doesn't rename: AIDL interface descriptors
     (`com.google.android.gms.constellation.internal.*`, Asterism), bind intent
     actions, `GoogleApi` feature names, DroidGuard flow names, Phenotype flag names,
     and gRPC/HTTP endpoints.
   - Rebuild the call graph from enabling chat features through to receiving the
     provisioning document and registering E2EE keys. Mark each GMS call as mandatory,
     fallback-able, or flag-gated.
   - Build the gap matrix. Rows: one per interface. Columns: needed by Messages, GMS
     behaviour, microG master, #3359/#3360, other relevant PRs. Cells: present, stub,
     missing, or divergent.
2. **Implementation.**
   - In a GmsCore fork, start from #3359/#3360 with the module layout the maintainer
     asked for, then close every gap marked mandatory in Phase 1.
   - Add DroidGuard flow support and SMS or flash-call verification routes only if
     Phase 1 shows them on the path for Jio/Jibe.
   - Must build with the repo's Gradle and Java toolchain and stay compatible with the
     project's minimum API level. Add unit and instrumentation tests where the repo has
     a pattern for them.
3. **Device validation (H3, H4).** Run acceptance tests T1–T5 on a device running
   microG with a relocked bootloader and the Jio SIM. **Open dependency:** no such
   device exists in this project yet (see Feasibility).
4. **Upstream PR.** Open it against microg/GmsCore only with Phase 3 evidence attached
   (redacted logs, screenshots, tested Messages versions), written and owned by a human
   contributor.

Why this method: static analysis of exactly the builds that work tells us *what* to
implement before any code is written, without needing a microG device. Only a live
device can settle server acceptance and feature parity. Neither half is enough alone.

### Acceptance tests (Phase 3)

| ID | Test | Pass criterion |
|----|------|----------------|
| T1 | Provisioning | Messages → Settings → RCS chats shows "Status: Connected"; bootloader locked; no root |
| T2 | Messaging | Send and receive 1:1 and group RCS with another Android user (text, media, typing indicators, read receipts) |
| T3 | iPhone interop | RCS with an iPhone on iOS 18 or later. Conditional: Apple and the iPhone's carrier must have RCS enabled |
| T4 | E2EE | Lock icon and matching verification codes with a Messages user; MLS with iPhone where rolled out |
| T5 | Version spread | T1 and T2 pass on at least two Messages releases, including the latest stable |

## Data Sources / Material Basis

- **Reference device:** Xiaomi 15, HyperOS, stock Google Play, Jio SIM (India), RCS
  working. Used only to pull the APKs, with no live tracing. The APKs are not committed
  to git.
- **Newer Messages build:** one recent release from APKMirror, verified by its signing
  certificate.
- **microG source:** microg/GmsCore master plus the branches of #3359, #3360, #3573,
  #3808 and #3830, cloned locally.
- **Standards:** GSMA RCC.71 (RCS Universal Profile), RCC.07 (client specification), RCC.14 (provisioning), TS.43
  (service entitlement), and the GSMA RCS E2EE / MLS specification.
- **Claims to verify, not trusted as fact:** the #2994 thread and the PR descriptions.

## Output Target

☐ Book chapter   ☐ Journal article   ☐ Grant proposal   ☐ Talk   ☑ Other:

- `output/recon-report.md`: call graph, gap matrix, H1/H2 verdicts, and a ranked list
  of failure points.
- A GmsCore fork branch with the implementation (Phase 2).
- After Phase 3: a test report and an upstream PR against microg/GmsCore#2994.

## Expected Results

- **Positive:** H1 holds and Phase 2 closes the gaps. On a device, T1–T5 pass, and the
  bounty is claimable at full payout if T5 passes.
- **Partial:** T1 and T2 pass, but T3 or T4 fail. Then Phase 1 is repeated against
  whichever of those failed.
- **Null (H1 rejected):** a mandatory client gate exists that microG can't satisfy, such
  as a certification or signature check. The report then names it precisely and works
  out whether an AOSP or permission change (allowed under the bounty) could satisfy it.
- **Null (H3 rejected):** a complete client is refused by Jibe. That is evidence of
  server-side gating, documented with the request microG sends and the response Jibe
  returns, as a reproducible finding. No client code can fix it.

## Ethical / Methodological Risks

- **Legal:** decompiling for interoperability (EU Software Directive Art. 6; US DMCA
  §1201(f)). Decompiled Google code is never committed or pasted. microG code is written
  fresh from the observed interfaces and behaviour.
- **Privacy:** pulled APKs carry no personal data. Any later device logs are redacted
  before sharing (phone number, IMSI/IMEI, IID/FCM tokens).
- **Validity:**
  - Static analysis shows branches, not which branch the remote Phenotype flags select
    for Jio/Jibe. Only Phase 3 settles that.
  - Server behaviour (H3) is invisible until Phase 3.
- **Staleness:** Messages ships roughly weekly. Pinned hashes and the second build check
  how quickly findings go stale. Analysis anchored on stable identifiers keeps re-checks
  cheap.
- **Upstream reception:** untested or AI-generated PRs get closed and their authors
  blocked. No PR goes up before Phase 3 evidence exists.
- **Bounty terms:** inconsistent ($14,999 in the title vs $5,000 on BountyHub). Not
  this study's concern; the user should confirm with the poster.

## Feasibility

- **Phases 1–2:** feasible in this container (jadx, apktool, ripgrep, git, JDK, Android
  SDK). The one input needed from the user is a few adb commands on the Xiaomi 15.
- **Phase 3:** **blocked** until a test rig exists. The Xiaomi 15 can't be flashed, and
  microG needs a system-level install with signature spoofing. Options:
  - **(a)** a used Pixel running CalyxOS (microG built in, supports relocking the
    bootloader), with the Jio SIM moved over or a second Jio SIM;
  - **(b)** a volunteer tester on a microG ROM who has RCS-capable carrier service.
- **Phase 4:** depends on Phase 3.

## Scope Boundaries (what is NOT investigated)

- Root-, Magisk- or unlocked-bootloader-based workarounds, and spoofing Play Integrity
  verdicts. These are excluded by the bounty rules and would not be accepted upstream.
- RCS clients other than Google Messages, for example carrier-built or open-source
  clients.
- Making Google certify microG devices, or any policy or regulatory work on RCS.
- Messaging over carrier-hosted (non-Jibe) RCS servers beyond what the Jio test case
  covers.

## Next Step

Hand off to writing-research-plan to produce `input/ideas/microg-rcs-google-messages-plan.md`.
