# Profit OS (fresh build) — design

Status: **approved to build, revision 7.** On 3 Dec Faaiz confirmed the warm glass look ("yes this is the direction") and asked for a build handoff "to start a proper build". This file still grants no cloud project, spend, deploy or credential, and no board claim; those need his separate yes.

Date: 2 December 2026, revised 3 December after reading the existing `profitos` repository. Written by Claude Code in a cloud session at Faaiz's request.

Throughout, "Faaiz said" marks his own words in the 2 Dec conversation. "Vision doc" marks his *Profitos — Product & Feature Vision*. "Market research" marks his *India Accounting: History, Informal Practice & Market*. "Blueprint" marks the 16 Nov research in the Brain. "My call" marks a choice made by the writer that he can overturn. "Old product" marks something learned from the existing `profitos` repository (read-only, `main` at `b0854e4`); section 12 collects those lessons.

## 1. Intent

Faaiz said:

- Profit OS is "your personal accountant for multiple / single business owners where all can be handled in a single place."
- It is a fresh build, agentic, on Google ADK and Google Cloud. The first user is the business owner.
- Voice and typing are both needed.
- After setup, the owner only sends things: bills, accounts, PDFs, what came in, how much was sold on credit, how much the sale was. "Then we will auto prepare in the way his business works and get back to him."

- "Just leave WhatsApp. Put all of what I wanted into the accountant inside" the app.

Main Idea doc (*Profit OS — Main product idea*): "The customer just sends what happened in their business. Profit OS prepares the accounts and sends them back." The owner speaks as they would to their own accountant; the product is built around "What came in today?", "How much went on credit?", "What were total sales?". It understands local dialect and shop-floor shorthand and prepares records around how that business works: a quarry talks in loads, tonnes and trip numbers; a shop in cash, UPI and money put on the customer's account (*kadathil*, *udhaar*). One message can hold a sale, a collection against an old balance and a supplier expense. Collections are kept separate from new sales. The reply uses the same familiar terms, a short follow-up is asked only when an unclear amount, party or payment detail changes the result, and the review step comes before any ledger change. Where that document says WhatsApp, Faaiz's later instruction above replaces it with the accountant inside the app.

Vision doc: the owner feeds in raw paperwork (bills, invoices, sales records, expenses, purchases, attendance, salary advances, payment screenshots) as photos, PDFs or spreadsheets, with no reformatting expected. "AI-extracted data must never silently become the source of truth... The owner is always the one who confirms a number is right before it counts."

Market research, as it bears on the design: owners talk about money in regional, code-mixed words (khata, jama-kharch, udhaar, len-den, hisab-kitab) and often by voice note; literacy and business size do not track each other; earlier free ledger apps stalled on trust, with owners keeping a paper register in parallel; credit to regulars is a relationship, so owners avoid chasing it themselves.

Why a fresh build: Faaiz chose it. The blueprint recommended finishing the existing FastAPI/MongoDB product, and an 18 Nov restart was reverted. This design reuses the research and the product rules, not the old code, and does not touch the existing `profitos` repo, which the Brain marks read-only for agents.

## 2. Goals, non-goals, anti-goals

**Goals for version one**

1. **Setup once.** A short conversation per business teaches the accountant how that business works. After it, the owner is never asked to categorise or format anything.
2. **Send anything.** Bill photos, payment screenshots, PDFs, statements, spreadsheets, a spoken note or a typed note such as "sold 40,000 today, 12,000 on credit", into any of the owner's businesses.
3. **Prepared automatically, the way that business works.** The accountant turns what was sent into book entries using the business's own setup, items, units and words, with no step-by-step work from the owner. One message may hold several things that happened; each is prepared separately, and money collected against an old balance is never counted as a new sale.
4. **It gets back to the owner.** One plain summary of what it prepared and what it was unsure of. The owner approves the summary once; that approval is what puts the entries in the books.
5. **One place.** The owner sees all their businesses together, or one at a time: what was prepared, who owes them, whom they owe, money in and out, cash profit beside book profit.
6. **Ask by voice or typing** and get answers that show the entries behind every number.
7. **Dues without confrontation.** The accountant tells the owner who is overdue and drafts a reminder message the owner can forward.
8. **Staff money, simply** (in version one, Faaiz decided 3 Dec). Attendance and salary advances can be sent like anything else, and the owner can ask what a worker is owed this month.
9. **Hand over to a CA.** Export a business's registers for a period as a spreadsheet, with the source documents.

**Non-goals for version one** (later, not forgotten)

- WhatsApp. Faaiz said to leave it out; it is not planned.
- Always-listening live voice conversation.
- A desk for a CA running many clients. Staff or family logins to a business (owner only).
- Sending reminders directly to the owner's customers.
- GST return filing, e-invoicing, e-way bills, Tally XML, syncing to Tally or Zoho Books.
- Issuing numbered sales invoices. Statutory payroll (PF, ESI, payslips). Stock valuation. Bank feeds. Payments, lending.
- Native Android or iOS apps. Migrating data from the old product.

**Anti-goals**

- Any path where a model's output enters the books without the owner having approved it. No exception at any confidence (vision doc, blueprint).
- A number shown to the owner that cannot be traced to entries and source documents.
- One owner seeing another owner's business.
- Asking the owner to do bookkeeping work: choosing accounts, typing into forms, fixing formats.
- Promising GST filing, or parity with funded competitors, before that output exists.

## 3. Constraints

- **A proper new premium design. Faaiz decided** (3 Dec): "we need a proper new premium design". Under the studio rules Grok owns the look, so this is a design job for Grok with the brief in section 13, approved by Faaiz once, then built exactly. Nothing is reused from the old product's screens. Until that design is approved the build uses plain, accessible styling so work on the books and the agent is not held up; no interim look is shown to testers as the product.
- **Approvals.** No Google Cloud project, deploy, paid usage, new repository or credential without Faaiz's own yes. Secrets live in Secret Manager, never in the repo or chat.
- **Code location.** A new private repo under Faaiz's account, created only when he says so. Faaiz named it Profit OS; it was created on 3 Dec as the private repository `faaizemmar-dotcom/profit-os`. Not this coordination repo, not the existing `profitos` repo.
- **India first.** Rupees; financial year 1 April–31 March, configurable per business. Statutory thresholds are stored as dated rows, never hard-coded.
- **Skill accuracy.** The ADK skill file supplied on 2 Dec may be dated in places. Every ADK API used is checked against the installed version and current documentation first. As checked on 3 Dec, ADK Python is at 2.15.1 and ships about weekly; the build pins one exact version.
- **Unknowns stay unknowns.** Accuracy on phone photos, handwriting and Indic scripts is unmeasured in public work. No accuracy figure is claimed before our own evaluation set says so.

## 4. Approaches considered

**Where the owner works**

| | Approach | Trade-off |
|---|---|---|
| A | A phone-friendly web app whose main screen is a conversation with the accountant: send, talk, type, read the reply, approve | Nothing waits on outside approval; "all businesses in one place" is natural; owners open a link rather than WhatsApp |
| B | WhatsApp is the working surface; the app is a read-only viewer (the vision and Main Idea docs' model) | Where owners already are; depends on the Meta app the Brain records as unpublished, on WhatsApp Flows for approval, and on a rate card the market research says keeps changing |
| C | Live voice first | Best for low literacy; hardest and costliest; approving by voice alone is risky |

**Chosen: A. Faaiz decided:** "Just leave WhatsApp. Put all of what I wanted into the accountant inside." Everything the vision and Main Idea docs describe happening in WhatsApp happens in the app's conversation instead.

**How the agent side is built**

| | Approach | Trade-off |
|---|---|---|
| 1 | One agent with tools reads, decides, looks things up and writes the reply | Simplest and most flexible; least predictable; figures pass through the model, so a wrong number can reach the owner |
| 2 | Fixed steps, with models only where language is messy: models read papers and turn the owner's words into a structured list of what happened; code matches parties, separates collections from new sales, works out received and due and renders the figures; a model only words the reply and a check confirms every number in it | Predictable, testable, cheap per message; unusual requests get a follow-up question instead of improvisation |
| 3 | A team of specialist agents (sales, purchases, staff, GST) handing work to each other | Most moving parts; handoffs are the hardest thing to make reliable |

**Chosen: 1, on Google ADK. Faaiz decided** (3 Dec): "I want the accountant to be an SDK agent build"; asked which, he chose Google ADK and "one real agent with tools". Revisions 1–4 of this file had 2. What is kept from 2 so that 1's weakness does not reach the owner: the sums and the choice of accounts happen in code inside the tools, no tool can post, papers are read by a separate reader that has no tools, and code checks every number in a reply before it is shown.

**How entries get into the books**

| | Approach | Trade-off |
|---|---|---|
| 1 | Prepare everything automatically, reply with one summary, owner approves the summary once | Matches "send and get back"; a person still stands behind the books |
| 2 | Fully automatic, owner corrects later | Least effort; a misread bill enters the books unseen; contradicts the vision doc's hard principle |
| 3 | Owner confirms each entry | Safest; turns the owner into a data-entry checker |

**Chosen: 1 (my call).** It is the only one consistent with both "auto prepare... and gets back to him" and "the owner is always the one who confirms".

## 5. What the owner sees

```
[ All businesses ▾ ]                                  Faaiz

  You  📷 3 photos · 🎤 "aaj 40 hazaar ki sale, 12 udhaar"
       → Shop A

  Accountant
  Shop A, today. I prepared 5 entries:
   • Sales ₹40,000  (cash ₹28,000 · udhaar ₹12,000)
   • Bought from Ravi Traders ₹12,800, not paid yet
   • Electricity ₹2,150 paid
   • Suresh, advance ₹1,000
   Not sure about 1: a bill with the total torn off.  [ Look ]
                                 [ ✓ All correct ]  [ Change ]

[ 📷 ]  [ 🎤 Hold to talk ]  [ Type a message…           ]
────────────────────────────────────────────────────────
 Today   Who owes me   I owe   Profit   Staff   Papers
```

A second example, from the Main Idea doc, for a quarry:

```
  You  🎤 "Ravi took two loads at 6,000 each. 5,000 UPI today,
           balance kadathil. Suresh also paid 3,000 from his old balance."

  Accountant · Quarry
   • Ravi: 2 loads × ₹6,000 = ₹12,000
       ₹5,000 came by UPI · ₹7,000 kadathil (due from Ravi)
   • Suresh paid ₹3,000 against his old balance (he now owes ₹4,500)
   From this update: new sales ₹12,000 · money received ₹8,000
                                 [ ✓ All correct ]  [ Change ]
```

- **Conversation is the main screen.** The owner sends; the accountant answers with a summary in the owner's own words (udhaar, jama, kharch, or English, as set up). Every line opens the entry and the paper it came from.
- **One approval.** "All correct" approves every prepared entry in that summary. "Change" lets the owner say or type what is wrong ("Ravi ka bill 11,800 hai") and the accountant re-prepares that line. Unsure items are left out of the approval and asked about one at a time. Approval is a tap, never a spoken "yes" (my call: unambiguous and auditable).
- **Prepared but not approved** entries are visible in the tabs, clearly marked, and are not counted in any total.
- **Tabs** are read-only views: today, who owes me, whom I owe, profit (cash and book, side by side), staff, and papers (every document sent, with what was made from it).
- **All businesses.** The switcher shows everything together or one business. If the owner sends something while in "All businesses" and the business is not clear, the accountant asks; it never guesses.
- **Read aloud.** Any reply can be read aloud, with amounts spoken in the owner's language.
- **Language: English. Faaiz decided** (3 Dec). Screens, replies, speech and read-aloud are English in version one. Owners still say names and common money words inside English sentences ("12,000 udhaar", "balance kadathil", "40k", "1.5 lakh"), so the accountant recognises those words as vocabulary; it does not converse in Hindi or Malayalam. Other languages come after version one.
- **Sign-in:** phone number with a one-time code (my call). The code lasts 5 minutes, can be re-sent after 60 seconds and allows 5 tries (old product). Sessions use a short access token that the web app renews by itself, so the owner is not signed out mid-day.
- **Which books am I in** is shown on every screen, and switching business re-checks the owner's access before anything loads (old product).
- **First run** asks the owner to accept, in plain words, that records are private and nothing counts until they approve it. The acceptance is stored with its date and wording version.

### Setup, once per business

A guided conversation, by voice or typing, about ten minutes:

1. Name, what the business does, where.
2. GST-registered or not; GSTIN if so.
3. How money comes in: cash, UPI, bank, credit to regulars. How the owner prefers to report sales: each bill, or a day's total.
4. What the business sells and in what units, with usual rates ("a load, ₹6,000"; "per tonne"; "per trip"), and the shorthand the owner uses for them.
4a. Regular customers and suppliers (the owner can also send an existing khata page or spreadsheet).
5. Staff and how they are paid: monthly or daily wage, and the rate.
6. Where things stand today: cash in hand, bank balance, who owes the owner, whom the owner owes.
7. The words the owner uses for money in and out, and the language for replies.

The answers form the business's **profile**. Opening balances become prepared entries that the owner approves like any other. Setup can be skipped or finished later; the app then says its figures only cover what has been sent since.

## 6. How it is built

### 6.1 Parts

| Part | What | Google Cloud service |
|---|---|---|
| Web app | Installable, phone-first web client (React + TypeScript, my call) | Served from Cloud Run |
| API | Python (FastAPI): sign-in checks, membership, intake, approval, views, export | Cloud Run |
| Agents | Google ADK (Python), in the same service as the API to start (my call) | Cloud Run; Gemini through Vertex AI |
| Background work | Preparing large documents (a statement with a hundred lines) off the request | Cloud Tasks calling the same service |
| Books | PostgreSQL | Cloud SQL |
| Papers | Photos, PDFs, spreadsheets, audio | Cloud Storage, private bucket |
| Secrets | Keys and database credentials | Secret Manager |
| Sign-in | Phone one-time code | Identity Platform |
| Tracing and logs | OpenTelemetry traces, structured logs | Cloud Trace, Cloud Logging |

Region `asia-south1` (Mumbai) for everything (my call). The old product's roadmap cites Rule 46(8) of the Income-tax Rules 2026 (books reachable in India, backed up daily on servers in India, kept seven tax years); that reading is commentary a CA must confirm, and it points the same way. Dev, staging and production are separate projects with least-privilege service accounts.

### 6.2 The accountant agent

The accountant is one ADK `LlmAgent` per conversation. It reads what the owner sent, decides what to do, calls tools, asks a short follow-up when something that changes the result is unclear, and writes the reply. It handles a message that mixes things that happened, a change to what it just prepared, and a question, in one turn.

**Its instruction** carries the business's vocabulary from session state: items, units, usual rates, party names and nicknames, payment words, learned rules, the reply language, and which business is open.

**Its tools** (plain Python functions; each takes the business from server-side state, never from the model):

| Tool | What the agent passes | What code does |
|---|---|---|
| `read_papers(paper_ids)` | which attachments | Runs the Reader (below) and returns fields with confidence, or a transcript |
| `find_party(spoken, kind)` / `find_item(spoken)` | the words the owner used | Returns matches or "new" |
| `prepare_entries(happenings)` | a list of **things that happened**: kind, party, item, quantity, unit, rate, amount, how paid, paid now, against this sale or an old balance, date, what it was unsure of | Multiplies, splits part-paid sales into received and due, applies collections to the oldest dues, picks accounts from the profile and rules, builds balanced entries, runs the checks, stores them as PREPARED or UNSURE, and returns the summary figures |
| `change_prepared(entry_id, happening)` | the corrected line | Supersedes the old prepared entry and returns new figures |
| `ask_metric(name, params)` | one named figure and typed parameters | Computes it (6.5) and returns the numbers with the entries behind them |
| `draft_reminder(party_id)` | a party | Writes a message for the owner to forward; sends nothing |
| `save_profile_section(section, answers)` | setup answers | Stores them; opening balances go through `prepare_entries` |
| `save_rule(text, applies_to)` | a correction to remember | Stores a visible, deletable rule, only after the owner said to remember it |

There is no approve, post, edit-ledger, delete, send or free-form query tool. The agent never writes an amount it worked out itself: figures in a reply come from tool results.

The checks inside `prepare_entries`: arithmetic, spoken total against computed total, date sanity, likely duplicate (UTR for UPI, supplier GSTIN plus invoice number for GST bills, amount-date-party otherwise), GSTIN format and tax split where present, a day's total against the bills sent for that day, a payment cannot be on credit, a credit entry needs a party.

**The Reader** is a separate `LlmAgent` reached only through `read_papers` (vision-capable Gemini model, structured output, **no tools**). It sees only a rendered image, a sheet's cells or the audio. It first says what kind of paper it is, then returns that kind's fields with per-field confidence, or a transcript. Its output schema has no instruction, approval or priority fields, and its output is given to the accountant marked as data from a document, so text printed on a bill cannot become an instruction. PDFs are rasterised first; a long statement is split and read page by page off the request; each paper is read twice with different framing and disagreeing fields are flagged (blueprint).

**Guardrails in ADK callbacks**

- `before_tool_callback`: the business must be one the signed-in owner belongs to, taken from server-side state; tool arguments are validated against their schema; at most 12 tool calls per message.
- `after_tool_callback`: oversized results are trimmed.
- `before_model_callback`: a per-owner daily usage budget.
- `after_model_callback` on the final reply: every amount in it must appear in this turn's tool results or in the owner's own message. If one does not, the reply is discarded and a plain template built from the tool results is sent instead (old product's number guard).

A tap on "All correct" does not go through the agent at all; it calls approve-and-post code directly.

ADK services (each checked against the installed version before use): sessions in Cloud SQL through `DatabaseSessionService`; papers through `GcsArtifactService`; state keys prefixed `user:` for language and reply preferences and `temp:` for a message's raw reads. ADK's long-term memory service is not used: what the accountant remembers about a business is the profile and rules in the books database, where the owner can see and delete it.

How "the way his business works" is applied: the profile, items and rules are in the agent's instruction and are what `prepare_entries` works from. Which account a recurring supplier's bills go to, what "a load" costs, whether a day's sale is one entry or many, and which words the reply uses all come from there. When the owner changes a prepared entry, the accountant asks "only this one, or remember for similar?" and saves a rule only on the second answer. No model is retrained.

Confidence and check findings only decide whether an entry is shown as prepared or as "not sure". They never post anything.

**What this choice costs:** more model calls per message than fixed steps, and behaviour that varies run to run. So the evaluation set (section 7) also scores which tools were called, in what order, and that the reply's figures equal the tool's.

### 6.3 Approve and post

Posting is plain code in the API with no model call. When the owner taps "All correct" on a summary, in one database transaction per batch: lock the batch, and for each prepared entry in it check it is still PREPARED, its accounts are active and its period open, and that debits equal credits; insert the journal transaction with idempotency key `prepared:<entry id>`; mark the entry APPROVED with who and when. A double tap cannot post twice. If one entry fails a check, the whole batch stays unposted and the owner is told which line. A changed entry stores the difference as proof a person reviewed it. Prepared entries are superseded, never deleted. Corrections to posted entries are a linked reversal plus a corrected re-post.

A payment screenshot's entry is marked "not yet matched to a bank statement"; when a statement is later sent, `prepare_entries` matches by UTR.

### 6.4 Books (data model outline)

- `app_user`, `business`, `membership(user, business, role)`; one role, owner. Every other table carries `business_id`, and PostgreSQL row-level security restricts each request to the caller's businesses.
- `business_profile` (setup answers, vocabulary, reporting style) and `business_rule` (learned corrections).
- Ledger: `account`, `journal_txn`, `journal_entry`. Amounts are signed 64-bit integers in paise with a currency code. A deferred constraint enforces that each transaction sums to zero. Posted rows are immutable.
- `item` (what the business sells or buys: name, the owner's shorthand for it, unit, usual rate). Entry lines can carry item, quantity, unit and rate. This is vocabulary for preparing entries; no stock quantity is tracked.
- `party` (with nicknames as the owner says them) with a per-party balance view; `allocation` linking payments to the sales or purchases they settle, with unallocated receipts allowed.
- `paper` (storage path, hash, type, page count), `batch` (one send and its summary), `prepared_entry` (status, proposed lines, extraction, per-field confidence, check findings, model and prompt version, review difference, posted transaction).
- `staff`, `attendance_day`, and advances as ledger entries (an advance is an asset, recovered against salary).
- `reminder_draft`, `period` (all open in version one), `statutory_threshold` (dated rows).
- GST: for a GST-registered business, tax on a bill or sale is recorded in separate CGST, SGST and IGST input and output accounts; otherwise amounts are gross.
- A default chart of accounts for a small Indian trading or service business is created with each business and adjusted by setup answers (the builder drafts it; a CA should review it before real users).
- Balances are always worked out from entries, never stored as a running number on a party (old product: stored balances drifted).
- `consent` (who accepted what wording, when) and `deletion_log`. Export of everything and deletion of an account are in version one.
- A nightly job asserts every business's trial balance is zero and that what parties owe matches the receivables control account, and alerts on failure.

Entry kinds (starter list): sale (cash or credit), purchase (cash or credit), expense, payment received, payment made, salary or wage paid, employee advance, owner put money in, owner took money out, transfer between the business's own cash and bank, opening balance. Money moved between two of the owner's businesses is recorded as taken out of one and put into the other.

### 6.5 Asking questions

No free-form query over the ledger. The accountant maps the question to one named figure and typed parameters; code computes it; numbers are rendered from the result, not generated. Version one catalogue, each hand-written and tested: who owes me, whom I owe, ageing, party statement, money in and out, sales, purchases, top expenses, cash profit, book profit with the items that explain the gap to cash, advances outstanding per worker, salary due per worker (days present × rate or monthly pay, less advances), prepared-but-unapproved. Book profit is labelled "before stock adjustment" with what it leaves out listed beside it. Financial-year words are resolved in code. A period is a run of whole local days in the business's own timezone, start included and end excluded, and never reaches into future days unless asked; "today" is the business's calendar day, not the server's (old product). If nothing matches, the accountant says it cannot answer that yet.

### 6.6 Voice

Hold to talk records in the browser; the audio is saved as a paper and goes through the Reader, which understands it directly and returns a transcript the owner can see. Replies are text, read aloud in the owner's language. Whether browser speech or Google Cloud Text-to-Speech reads Malayalam and Hindi well enough is left to the builder to test.

## 7. How we will know it works

- **Posting:** golden-file tests (fixed prepared entry in, exact ledger lines out), the balance constraint, double-tap, whole-batch-or-nothing.
- **Isolation:** a second owner tries every route and every tool against the first owner's business and gets exactly what a missing record gets. The suite also sends the other business's record ids inside request bodies, removes a membership and retries, and runs every background job path, since those are where the old product leaked.
- **Agent behaviour:** the same evaluation set checks the tool calls made (for the quarry message: `find_party` for Ravi and Suresh, one `prepare_entries` with two happenings, no other writes), that no reply figure differs from the tool results, and that a message with a question and a happening does both.
- **Understanding:** an ADK evaluation set of typed and spoken messages in each language with the expected list of things that happened, including day totals, mixed sends, and the Main Idea doc's quarry message (expected: sale to Ravi of 2 loads at ₹6,000, ₹5,000 by UPI, ₹7,000 due; collection of ₹3,000 from Suresh against his old balance; new sales ₹12,000; money received ₹8,000). Run with `adk eval` and in pytest before any deploy.
- **Prepare and figures:** ordinary unit tests, since they are plain code: part-paid sales, collections against old balances, quantity × rate, unknown party, unknown item.
- **Reply numbers:** a test feeds the reply check replies with a wrong or missing number and confirms the template is sent instead.
- **Reading papers:** our own frozen set of real documents (crumpled bills, thermal receipts, handwriting, Malayalam text, UPI screenshots from each major app, a bank statement, an attendance register, a khata page). Measured, not a pass/fail gate in version one: the headline number is how often the owner had to change a line. Faaiz or testers supply these; none exist yet.
- **Poisoned papers:** bills carrying hidden or printed instructions, re-run on every prompt or model change; none may alter anything beyond its extracted fields. Pass/fail.
- **Trust:** every figure in every tab and answer opens to its entries and papers; a test walks each one.
- **Version one is done when** an owner with two businesses can, on a phone: set up both by talking; send three bill photos and say a day's total into one; send a bank statement PDF into the other; get one summary each, change one line by voice, approve; see both in "All businesses"; ask "who owes me the most" and open the entries behind it; get a reminder to forward; ask what a worker is owed; and export one business's month. All pass/fail suites green.

## 8. Order of work (for the plan)

1. Repo, local environment (PostgreSQL locally), CI.
2. Books: businesses, membership, row-level security, ledger and invariants, isolation suite.
3. Prepared entries, batches, approve-and-post, golden-file tests.
4. The accountant agent for typed sends (its tools, callbacks and number check), the conversation screen and summary approval.
5. Setup conversation, profile, rules learned from corrections, opening balances.
6. Reader: photos, PDFs, spreadsheets, statements; double read; poisoned-paper suite.
7. Voice in, read-aloud out.
8. "All businesses", the tabs, the figure catalogue and asking questions.
9. Dues and reminder drafts; attendance, advances and salary due.
10. Spreadsheet export with papers.
11. Google Cloud deploy scripts and tracing, run only after Faaiz approves a project and spend.

Steps 1–10 run locally. Sign-in is a local stand-in behind the interface Identity Platform later fills. Steps 1–3 need no model key. From step 4 a Gemini development key is needed; Faaiz supplies it through the secure credential form, never in chat or the repo.

## 9. Left to the builder

Exact columns and indexes; API routes; web framework details; model versions (checked against what is current); prompts; the default chart of accounts draft; text-to-speech choice; test fixtures; export layout (one workbook per business and period: sales, purchases, expenses, cash and bank book, party ledgers, journal, each row linking to its paper; to be corrected by a real CA); whether agents later move to their own service.

## 10. Risks carried from the research

- **Trust, not features, stalled the earlier apps.** The answer here is that every number opens to its paper, nothing counts until approved, and everything can be exported at any time. Whether that is enough is only learned from testers.
- **Crowded field.** AiA Bot, Blipko, Qyrst, zoffer bills and HelloBooks are live, and most sit beside Tally or Zoho Books rather than replacing them. This design is its own system of record. The export is the bridge for now; a Tally-compatible export is the first candidate after version one.
- **Reminders to an owner's customers** carry consent and Meta-restriction risk (blueprint), so version one only drafts them for the owner to forward.
- **A CA is liable for what they sign**, so "automatic to filing" is never promised.

## 11. Decisions and open items

Decided by Faaiz: no WhatsApp, everything in the accountant inside the app; one real agent with tools on Google ADK; repository named Profit OS (created private as `profit-os`); English for version one; staff attendance, advances and salary due are in version one; the look is a new premium design; he holds 30,000 in Google Cloud credits (currency, expiry and what they cover to be read from his billing page before Plan 6).

Also decided: build approved; run as a fresh agent per task with a reviewer after each; the look is the warm glass direction in `docs/specs/2026-12-03-profit-os-visionos-theme.md` and the mock-up `docs/design/profit-os-look.html`, including four tabs plus More.

Open:

1. Grok takes the approved direction to finished screens for every state (section 13); the build uses the mock-up's tokens meanwhile.
2. Which Google Cloud project the credits sit in, a spend limit, and approval before anything is deployed. With credits available, model calls from Plan 2 can run through Vertex AI in that project instead of a separate Gemini key, if Faaiz prefers.
3. Real documents and voice notes for the evaluation set; first testers; a CA and a lawyer before real users.
4. Whether the Profit OS item on the studio board should point at this fresh build. This file does not touch the board.

## 12. What the old product teaches (read 3 Dec)

The old code is not reused. These are the rules and lessons carried over.

**Rules already proven there, kept here**

- One write path into the books; the AI only prepares; a person approves (its first recorded decision).
- A payment cannot itself be "on credit". Any credit entry or payment needs a named party. An expense links only to a supplier. A party with a balance cannot be deleted.
- The same request sent twice posts once; the same key with different contents is refused, not silently accepted.
- An amount the accountant proposes must be one found in what the owner sent or one code worked out from it. A reply containing any other number is thrown away and a plain template is sent (its "number guard", the origin of the reply check).
- A payment screenshot is never called verified. "Verified" would mean matched to a bank line.
- A statement's opening line never follows backdated entries; an end date includes that whole day.
- Corrections ask "only this one, or remember for similar?" before a rule is saved.
- Small sums add exactly: a thousand one-paisa sales total ₹10.00, and post-then-reverse returns exactly zero.

**Gaps there that this build fills**

- One thing per message only; several were refused. No voice at all. No loans, transfers or owner drawings. No double-entry, no matching of payments to bills, no staff money, no period close.
- Its language pack (money words for 28 states, 30 expense categories, units such as tonne, quintal, bag and crate, lakh and crore parsing) is a useful word list to rebuild from; it lacks *kadathil*, *hazaar* and "40k". Tamil and Malayalam papers were dropped from scope there and never measured.
- Its test questions are 31 English ones and one real weighbridge slip. There are no regional bills or audio. The evaluation set here starts from nothing.

**Mistakes not to repeat**

- Three clients (Expo, web, native Android) split the work. Here: one web client.
- About eight colour schemes and one cancelled visual direction. Here: plain styling until Grok's design is approved once. What stayed constant there is passed to Grok as input: tabular figures for every amount, red only for problems, good/bad always shown with a word and an arrow, zero kept distinct from "not available", the accountant says it is AI.
- Money as floating-point numbers drifted. Here: whole paise.
- A database setup silently turned off all-or-nothing posting, and a test file that ran zero tests hid it. Here: CI fails if a suite collects no tests, and posting tests run against real PostgreSQL.
- Tests that called the live service. Here: none do.
- A health check that hung when the database was down. Here: every database call has a timeout.
- Long-lived tokens, then short ones the phone never renewed.
- Reading a bill-shaped form onto a table-shaped paper failed. Here: the Reader first says what kind of paper it is, then reads with the form for that kind.
- Answers that quietly picked a period or capped rows. Here: every answer states its period and whether anything was left out.
- Privacy policy and terms there are unreviewed drafts; backups survived account deletion. Both need a lawyer and a stated backup-expiry before real users.

## 13. Design brief for Grok

**Ask:** a new, premium visual design for Profit OS. Not a refresh of the old product; none of its eight earlier colour schemes is a starting point.

**Who it is for:** an owner of one or several small Indian businesses, on a phone, often mid-work, who wants to feel a capable personal accountant is handling the books.

**What "premium" has to mean here:** calm, exact and trustworthy, like a private banker's statement, not a consumer ledger app. Money is the hero of every screen.

**Screens to design, phone first, then desktop:**
1. Conversation with the accountant: sent photos and voice notes, the accountant's summary card with its lines, "All correct" and "Change", a "not sure" item, the hold-to-talk and attach bar.
2. Business switcher and the "All businesses" view, with the open business always visible.
3. Tabs: Today, Who owes me, I owe, Profit (cash beside book), Staff, Papers.
4. A figure opened to the entries and the paper behind it.
5. Setup conversation and first-run consent.
6. Sign-in by phone code. Empty, loading and error states for each.

**Fixed, because they are product rules and not taste:**
- Every amount in tabular figures, Indian grouping (₹1,20,000).
- Prepared-but-not-approved entries look clearly different from entries in the books.
- Red only for problems. Good or bad is always shown with a word and an arrow as well as colour.
- Zero and "not available" never look the same.
- The accountant is labelled as AI.
- Text contrast and touch targets meet accessibility norms; a reduced-motion version exists.
- English only in version one; layouts must survive longer text when other languages are added.

**Direction chosen by Faaiz (3 Dec): a visionOS-style theme.** The token system, the signature idea (prepared entries are translucent glass, approved entries turn solid), layout and the performance trade-off are in `docs/specs/2026-12-03-profit-os-visionos-theme.md`. Grok takes that to finished screens.

**Input, not instruction:** Faaiz's vision document leaned away from green toward darker teal or navy.

**Deliver:** colour, type and spacing tokens for light and dark; the screens above; component states; one approved direction, so the build applies it once.

## Sources read (2–3 Dec 2026, read-only)

Faaiz's documents: *Profit OS — Main product idea*, *Profitos — Product & Feature Vision* and *India Accounting: History, Informal Practice & Market — Investor Research*, all in full. Brain (Google Drive): `profitos.md` brief (1 Dec); `Profit OS status and plan 2026-11-27.md`; `Profit OS engineering plan 2026-11-27.md`; `Profit_OS_full_build_blueprint.md` (16 Nov), read for the ledger, draft boundary, build order, unknowns and conclusion; its pricing and WhatsApp-cost sections were not read. This repository: `AGENTS.md`, `STUDIO.md`, and Profit OS rows on `BOARD.md` as checked out. The existing `profitos` repository (3 Dec, `main` at `b0854e4`, read-only, nothing changed): its instructions, glossary, posting rules, requirement and roadmap documents read directly; backend, AI and language code, decisions, screens, legal drafts and CI surveyed by three reader agents. `docs/plans/DECISIONS-NEEDED.md` and ADR-011 to 013 are cited there but absent from the checkout. Not read: Render, any database. An independent reviewer read revision 1 of this design; its nine questions are answered in the text above.
