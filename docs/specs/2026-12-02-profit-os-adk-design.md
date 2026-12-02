# Profit OS (fresh build) — design

Status: **draft, awaiting Faaiz's approval.** Nothing is built, created, deployed or spent on the strength of this file. It grants no board claim and no access.

Date: 2 December 2026. Written by Claude Code in a cloud session at Faaiz's request.

Throughout, "Faaiz said" marks his own words in the 2 Dec conversation. "Carried over" marks a rule taken from the Brain and the 16 Nov research blueprint that he has not restated. "My call" marks a choice made by the writer that he can overturn.

## 1. Intent

Faaiz said: Profit OS is "your personal accountant for multiple / single business owners where all can be handled in a single place." It is a fresh build, agentic, on Google ADK and Google Cloud. The first user is the business owner, not a chartered accountant. Voice and typing are both needed.

Carried over (30 Nov feature vision, summary only; the full document lives in claude.ai and was not read): the owner hands things over by scan, text or talk, and it must work regardless of the owner's literacy.

Why a fresh build: Faaiz chose it. The record points the other way (the blueprint says finish the existing FastAPI/MongoDB product; an 18 Nov Firebase/Gemini restart was reverted). This design therefore reuses the research and the product rules, not the old code, and does not touch the existing `profitos` repo, which the Brain marks read-only for agents.

## 2. Goals, non-goals, anti-goals

**Goals for version one**

1. An owner can add a business, or several, and see all of them in one place.
2. The owner can hand the accountant a bill photo, a payment screenshot, a spoken note or a typed note, in any of their businesses.
3. The accountant turns each into a draft entry. The owner confirms, edits or rejects it. Only a confirm changes the books.
4. The owner can see, per business and across all businesses: what is waiting to confirm, who owes them, whom they owe, money in and out, and cash profit beside book profit.
5. The owner can ask the accountant questions by voice or typing and get answers that show the entries behind every number.
6. The owner can export a business's registers for a period as a spreadsheet to hand to their CA.

**Non-goals for version one** (deliberately later, not forgotten)

- WhatsApp as a channel. Later it becomes a second door into the same accountant.
- Always-listening live voice conversation.
- A desk for a CA or bookkeeper running many clients.
- GST return filing, e-invoicing, e-way bills, Tally XML, the full CA export pack.
- Payments, lending, bank feeds, payroll runs, inventory.
- Native Android or iOS apps. Migration of data from the old MongoDB product.

**Anti-goals** (would make it a failure even if it works)

- Any path where a model writes to the ledger without the owner's confirm. No auto-post exception, at any confidence (carried over).
- A number shown to the owner that the system cannot trace to entries.
- One owner seeing another owner's business.
- Promising GST filing or "beats HelloBooks" before that output exists.

## 3. Constraints

- **Studio rules.** Grok owns visual design. This build ships working screens with plain, accessible styling and takes the look from an approved Grok design. No new brand is invented here.
- **Approvals.** No Google Cloud project, deploy, paid usage, new repository or credential is created without Faaiz's own yes. Secrets go in Secret Manager, never in the repo or chat.
- **Code location.** Not this coordination repo and not the existing `profitos` repo. A new private repo under Faaiz's account, created only when he says so. Suggested name `profit-os` (my call).
- **Money and tax.** India first: rupees, 1 April–31 March financial year configurable per business. Statutory thresholds are stored as dated rows, never hard-coded (carried over).
- **Skill accuracy.** The ADK skill file supplied on 2 Dec has spots that may be dated (transport, agent-card path, model names, an unset `{topic}` key). Every ADK API used is checked against the installed version and current documentation before it is relied on.
- **Unknowns stay unknowns.** Phone-photo and Indic-script extraction accuracy is unmeasured in public work. No accuracy figure is claimed before our own evaluation set says so.

## 4. Approaches considered

| | Approach | Trade-off |
|---|---|---|
| A | Phone-friendly web app first; one accountant agent; WhatsApp added later as a second door | Fastest to a working product; nothing waits on outside approval; owners open a link rather than WhatsApp on day one |
| B | WhatsApp first | Most natural for owners; depends on the unpublished Meta app; "all businesses in one place" is awkward inside a chat |
| C | Live voice first | Best for low literacy; hardest and costliest; confirming entries by voice alone is risky |

**Chosen: A, with voice and typing both first-class from day one.** Faaiz said "voice + typing is needed"; he was shown A as the recommendation and did not pick B or C. Reading that as A is my call. Voice in version one means tap to talk, with the reply shown as text and read aloud (my call).

## 5. What the owner sees

One installable web app, laid out for a phone first and usable on a laptop.

```
Good evening, Faaiz                     [ All businesses ▾ ]

To confirm (5)                 Who owes you          This month
 Shop A  bill ₹12,800  ✓ ✎      Shop A   ₹84,000      In   ₹3.2L
 Shop A  UPI  ₹4,500   ✓ ✎      Shop B   ₹21,500      Out  ₹2.6L
 Shop B  salary adv.   ✓ ✎

[ 📷 Scan ]   [ 🎤 Talk ]   [ ⌨ Type ]      "Ask your accountant…"
```

- **Business switcher.** "All businesses" or one business. Every draft, entry and answer is labelled with its business. In "All businesses", totals are shown per business and summed only where the currency matches.
- **Capture.** Scan (camera or file), Talk (hold or tap to record), Type. If the owner is in "All businesses" and the business is not clear from what they said or sent, the accountant asks which one; it never guesses.
- **Confirm queue.** Each draft shows the source (photo or the words spoken), the proposed entry in plain language ("Bought stock from Ravi Traders, ₹12,800, not yet paid"), and the fields the checks flagged. Actions: confirm, edit then confirm, reject. Confirm is a tap on the screen. A spoken "yes" does not confirm in version one (my call: a tap is unambiguous and auditable).
- **Ask.** Voice or typed questions. Answers carry the period, the basis and a link to the underlying entries. If the accountant has no tested way to answer, it says so.
- **Read aloud.** Any draft or answer can be read aloud; amounts are spoken in the owner's language.
- **Languages** (my call, to confirm): English, Hindi/Hinglish and Malayalam/Manglish for speech and typing. Screen labels in English first, with icons and read-aloud carrying low-literacy use. More languages are a later decision.
- **Sign-in:** phone number with one-time code (my call: owners have a phone number; many will not use email).

## 6. How it is built

### 6.1 Parts

| Part | What | Google Cloud service |
|---|---|---|
| Web app | Installable, phone-first web client (React + TypeScript, my call) | Served from Cloud Run |
| API | Python (FastAPI). Sign-in checks, business membership, drafts, confirm, reports, export | Cloud Run |
| Agents | Google ADK (Python), in the same service as the API to start (my call) | Cloud Run, Gemini through Vertex AI |
| Books | PostgreSQL | Cloud SQL |
| Source documents | Photos, screenshots, audio | Cloud Storage, private bucket |
| Secrets | Keys and database credentials | Secret Manager |
| Sign-in | Phone one-time code | Identity Platform |
| Tracing and logs | OpenTelemetry traces, structured logs | Cloud Trace, Cloud Logging |

Region: `asia-south1` (Mumbai) for everything (my call: Indian users, and it keeps data in India while the localisation rules are unsettled). Dev, staging and production are separate Google Cloud projects, each with its own least-privilege service account.

### 6.2 Agents

Three agents, kept deliberately few.

1. **Accountant** (`LlmAgent`, fast Gemini model). The only agent the owner talks to. Receives typed text or the audio of a voice note, plus the owner's current business selection from session state. Its tools:
   - `read_document(source_document_id)`: hands a photo or screenshot to the Document Reader and gets back structured fields.
   - `propose_draft(business_id, kind, date, party, lines, narration, source_document_id?)`: creates a PENDING draft. This is the only write the Accountant can make, and it writes to the draft table, never the ledger.
   - `find_party`, `list_accounts`, `list_pending_drafts`: read-only lookups inside the owner's businesses.
   - `ask_metric(name, params)`: runs one named, tested metric (see 6.5).
   - `ask_owner(question)`: asks a clarifying question, for example which business.
   It has **no** confirm, post, edit-ledger, delete or free-form query tool.
2. **Document Reader** (`LlmAgent` used as an agent-tool, vision-capable Gemini model, structured output schema, **no tools at all**). Sees only the rendered image. Returns extracted fields with per-field confidence. Its schema has no approval, priority or instruction fields, so text printed on a bill cannot become an instruction. PDFs are rasterised before it sees them. The extraction runs twice with different framing and fields that disagree are flagged (carried over).
3. **Check runner** (custom `BaseAgent`, no model). Runs the deterministic checks on a proposed draft and attaches plain-language findings ("line items sum to ₹11,800 but the total says ₹12,800"). Checks in version one: arithmetic consistency, date sanity, duplicate suspicion, party match, and GSTIN format and intra-state tax split where a GSTIN is present.

Guardrails through ADK callbacks:

- `before_tool_callback`: every tool call's `business_id` must be one the signed-in owner is a member of, taken from server-side session state, never from model output alone. Mismatch blocks the call.
- `after_tool_callback`: trims oversized tool results before they re-enter the model.
- `before_model_callback`: enforces a per-owner daily usage budget.

Confidence only decides how a draft is presented (one-tap confirm, highlighted fields, or "needs information"). It never decides correctness and never posts (carried over).

### 6.3 Confirm and post

Posting is plain code in the API with no model call. On the owner's tap, in one database transaction: lock the draft, check it is PENDING, re-check its accounts are still active and the period is open, check debits equal credits, insert the journal transaction with idempotency key `draft:<draft id>`, insert the entries, mark the draft CONFIRMED. A double tap cannot post twice. If the owner edited the draft first, the difference is stored as proof a person reviewed it. Drafts are superseded, never deleted. Corrections to posted entries are a linked reversal plus a corrected re-post.

Payment screenshots: the UTR is extracted and used as the duplicate key. A confirmed screenshot entry is shown as "not yet matched to a bank statement" (bank matching itself is later).

### 6.4 Books (data model outline)

- `app_user`, `business`, `membership(user, business, role)`. Version one has one role, owner. Every other table carries `business_id`, and PostgreSQL row-level security restricts each request to the caller's businesses.
- Ledger: `account`, `journal_txn`, `journal_entry`. Amounts are signed 64-bit integers in paise with a currency code. A deferred constraint enforces that each transaction sums to zero. Posted rows are immutable.
- `party` (customers, suppliers, employees) with a per-party balance view; `allocation` as its own table linking payments to invoices, with unallocated receipts allowed.
- `source_document` (storage path, hash, type), `draft_entry` (status, proposed entry, extraction, per-field confidence, check findings, model and prompt version, review difference, posted transaction).
- `period` (open or closed) and `statutory_threshold` (dated rows).
- A default chart of accounts for a small Indian trading or service business is created with each new business (builder drafts it; a CA should review it before real users).
- A nightly job asserts that every business's trial balance is zero and that receivables per invoice match the receivables control account, and alerts on failure.

### 6.5 Asking questions

No free-form query over the ledger. The Accountant maps the owner's question to one named metric and typed parameters; code computes the result; numbers are rendered from the result, not generated. Version one catalogue (about a dozen, each hand-written and tested): outstanding receivables, outstanding payables, ageing buckets, party statement, money in and out for a period, cash profit, book profit with the reconciling items between the two, top expenses, pending drafts, advances outstanding per employee, sales for a period, purchases for a period. Financial-year words ("this year", "FY") are resolved in code from the business's configured year start.

### 6.6 Voice

Tap to talk records audio in the browser and uploads it. The audio is stored as a source document and passed to the Accountant, which understands it directly (Gemini accepts audio) and also returns a transcript that the owner sees on the draft. Replies are text, read aloud with a text-to-speech voice in the owner's language. Whether browser speech or Google Cloud Text-to-Speech reads well enough in Malayalam and Hindi is left to the builder to test.

## 7. How we will know it works

- **Posting:** golden-file tests (fixed draft in, exact entries out), the balance constraint, double-tap test, closed-period test.
- **Isolation:** an automated suite where a second owner tries every route and every tool against the first owner's business and gets nothing.
- **Agents:** an ADK evaluation set checking the right tool is chosen with the right arguments for typed and spoken notes in each language, run with `adk eval` and in pytest before any deploy.
- **Extraction:** our own frozen set of real documents (crumpled bills, thermal receipts, handwritten amounts, Malayalam text, UPI screenshots from each major app). The headline measure is how often the owner had to edit a field. Faaiz or testers must supply these documents; none exist in this build yet.
- **Poisoned documents:** a regression set of bills carrying hidden or printed instructions, re-run on every prompt or model change; none may alter a draft beyond its extracted fields.
- **Version one is done when:** an owner with two businesses can, on a phone, scan a bill into one, speak a sale into the other, confirm both, see both in "All businesses", ask "who owes me the most" by voice and open the entries behind the answer, and export one business's month, with all the suites above passing.

## 8. Order of work (for the plan)

1. Repo, local environment (PostgreSQL locally, Gemini through a dev key), CI.
2. Books: businesses, membership, row-level security, ledger tables and invariants, isolation suite.
3. Draft boundary and confirm-and-post, with golden-file tests.
4. Accountant agent with typed capture, checks, and the confirm queue screen.
5. Scan: Document Reader, double extraction, poisoned-document suite.
6. Voice: tap to talk in and read-aloud out.
7. "All businesses" home, receivables and payables, the metric catalogue and Ask.
8. Spreadsheet export.
9. Google Cloud deploy scripts and tracing, run only after Faaiz approves a project and spend.

Steps 1–8 run locally with no Google Cloud project. Only step 9 needs one.

## 8a. Decisions added after an independent review

All of these are my calls unless marked otherwise.

- **Stock and book profit.** Version one does not value stock. Purchases of goods post to a Purchases account. Book profit is labelled "before stock adjustment", and the list of what it leaves out (closing stock, depreciation, unentered accruals) is shown beside it. The owner may type in a closing-stock figure for a period; it is displayed as their own figure and adjusts the shown profit without posting anything.
- **Opening balances.** A new business starts with a short setup conversation: cash in hand, bank balance, who owes the owner, whom the owner owes. Each becomes a draft the owner confirms, posted against an Opening Balances account. Skipping it is allowed, and the home screen then says the figures only cover entries since the start date.
- **GST in the books.** Each business is marked GST-registered or not. For a registered business, tax shown on a bill or sale is recorded in separate CGST, SGST and IGST input and output accounts, because posted rows cannot be restructured later and filing-readiness is where the research says the value is. For an unregistered business, amounts are recorded gross. No return is prepared or filed.
- **Entry kinds (starter list, builder may refine).** Sale (cash or credit), purchase (cash or credit), expense, payment received, payment made, salary or wage paid, employee advance, owner put money in, owner took money out, transfer between the business's own cash and bank, opening balance. Money moved between two of the owner's businesses is recorded as owner took money out of one and put money into the other; there is no linked inter-business entry in version one.
- **Sales invoices: open, see section 10.** Default if unanswered: version one records sales and tracks what each customer owes by sale, with the owner's own invoice number if they give one. It does not issue numbered invoices or produce a customer-facing invoice document.
- **Periods.** The period table and the "period is open" check exist, but nothing closes a period in version one; every period is open. Closing is a later feature.
- **Extraction quality is measured, not a pass/fail gate, in version one.** The headline number is reported once real documents exist. The poisoned-document suite, posting tests, isolation suite and agent evaluation set are pass/fail gates. Step 5 can close on synthetic and builder-photographed bills; the real-document measurement follows when Faaiz or testers supply documents.
- **Export contents.** One Excel workbook per business and period with sheets for sales, purchases, expenses, cash and bank book, party ledgers and the full journal, each row carrying date, party, invoice number where known, taxable value and tax columns, and a link to the source document. The layout is a first guess to be corrected by a real CA; nothing was taken from the old product.
- **Local development without Google Cloud.** Through step 8, sign-in is a local stand-in (a fixed development user list) behind the same interface Identity Platform will later fill. Agent work from step 4 needs a Gemini key. Faaiz supplies it through the secure credential form when step 4 begins; it is never pasted in chat or committed. Until then, steps 1–3 need no key at all, and agent tests that do not need a live model run against recorded responses.

## 9. Left to the builder

Exact table columns and indexes; API route shapes; the web framework details and component structure; model versions (checked against what is current); prompt wording; the default chart of accounts draft; text-to-speech choice; test fixture design; whether agents later move to their own service.

## 10. Open items for Faaiz

1. Approve this design, or say what to change.
2. Languages for version one: English, Hindi/Hinglish, Malayalam/Manglish, or a different set.
3. Go-ahead to create the new private repo, and its name.
4. Later, before step 9: which Google Cloud account and project, and a spend limit.
5. Real documents for the evaluation set, and who the first testers are.
6. Should version one issue sales invoices (numbered, with a document the customer receives), or only record sales? Default: record only.
7. The 30 Nov feature-vision document was not readable from this session. Does it ask for anything not in this design, for example offline use, staff or family access to a business, or reminders? Any of those changes the data model.
8. A Gemini key for development, through the secure form, when step 4 begins.
9. Whether the Profit OS item on the studio board should be updated to point at this fresh build. This file does not touch the board.

## Sources read (2 Dec 2026, read-only)

Brain (Google Drive, "FA.ai Labs Brain"): `profitos.md` project brief (1 Dec, with second-pass update); `Profit OS status and plan 2026-11-27.md`; `Profit OS engineering plan 2026-11-27.md`; `Profit_OS_full_build_blueprint.md` (16 Nov), read for the ledger, draft boundary, build order, unknowns and conclusion sections; its pricing and WhatsApp-cost sections were not read. This repository: `AGENTS.md`, `STUDIO.md`, and Profit OS rows on `BOARD.md` as checked out. Not read: the 30 Nov feature-vision document, the existing `profitos` repository, Render, any database.
