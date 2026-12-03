# Profit OS Fresh Build Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

> **Status: draft for Faaiz. Not authorised.** The design it implements is still awaiting his approval, though he has decided its main choices. The private repository `faaizemmar-dotcom/profit-os` was created on 3 Dec at his word and is empty. Nothing here grants a board claim, a repository, a cloud project, a key or spend. Work starts only after Faaiz approves the design, says to create the repository, and names how he wants it executed.

**Goal:** Build Profit OS from nothing: an accountant inside a phone-friendly web app that an owner sends bills, notes and voice to, which prepares the books the way that business works and posts only what the owner approves.

**Architecture:** One Python service (FastAPI + Google ADK) over PostgreSQL, with a React web client. The accountant is one ADK agent with tools; the tools' code matches, computes, checks and prepares, a separate tool-less reader handles papers, and only the owner's approval posts. Every table is scoped to a business and guarded by PostgreSQL row-level security.

**Tech Stack:** Python 3.12, FastAPI, SQLAlchemy 2, Alembic, psycopg 3, PostgreSQL 16, pytest, ruff, uv; Google ADK (Python) pinned to an exact 2.15.x release, with Gemini; React + TypeScript + Vite; later Cloud Run, Cloud SQL, Cloud Storage, Secret Manager, Identity Platform in `asia-south1`.

**Spec:** `docs/specs/2026-12-02-profit-os-adk-design.md` (revision 6) in `faaizemmar-dotcom/codex`. Copy it into the new repository at `docs/design.md` in Task 1; executors read both.

## How this plan is split

The design covers several subsystems, so it is six plans, each ending in working, tested software. This file holds the roadmap for all six and the full task list for Plan 1. Plans 2–6 are written when the one before them is done, because their exact interfaces depend on what was built and on ADK APIs that must be checked against the installed version at that time.

| Plan | Delivers | Design steps | Needs from Faaiz before it starts |
|---|---|---|---|
| 1. Books and posting | Businesses, isolation, double-entry ledger, prepared entries, approve-and-post, nightly check, API for all of it | 1–3 | Design approval and how to run the build (repository exists) |
| 2. The accountant, typed | The accountant agent, its tools, callbacks and reply number check; conversation screen; summary approval; evaluation set scoring tool calls and figures | 4 | Gemini access: a development key through the secure form, or Vertex AI in his credited project |
| 3. Setup and learning | Setup conversation, profile, items and units, opening balances, rules from corrections, consent record | 5 | — |
| 4. Papers and voice | Reader for photos, PDFs, spreadsheets, statements; paper-kind step; double read; poisoned-paper suite; hold-to-talk; read-aloud | 6–7 | Real sample documents and voice notes |
| 5. One place | All-businesses view, tabs, figure catalogue, questions, dues and reminder drafts, staff money, export, account export and deletion | 8–10 | Grok's approved premium design (staff money is in) |
| 6. Google Cloud | Deploy scripts, Identity Platform sign-in, tracing, backups, budgets | 11 | The project holding his 30,000 credits, spend limit, explicit deploy approval |

## Global Constraints

- Repository: `faaizemmar-dotcom/profit-os` (private). Never the `codex` coordination repo, never the existing `profitos` repo (read-only for agents).
- No Google Cloud project, deploy, paid usage, new repository or credential without Faaiz's own yes. No secrets in the repo, prompts, logs or chat.
- No model output enters the books without the owner's approval. No agent has an approve, post, edit-ledger, delete, send or free-form query tool.
- Amounts are signed 64-bit integers in paise with a currency code. No floating-point money anywhere, including API payloads (send paise as integers).
- Every table except `app_user` and `statutory_threshold` carries `business_id` and has a row-level security policy.
- Balances are computed from entries; none is stored as a running number.
- "Today" and every period use the business's own timezone (default `Asia/Kolkata`); a period is whole local days, start included, end excluded.
- Financial year 1 April–31 March, start month configurable per business.
- Posted ledger rows are immutable; corrections are a linked reversal plus a re-post.
- Tests never call a deployed service. CI fails if any test file collects zero tests. Posting tests run against real PostgreSQL, not a stand-in.
- Every database call has a timeout (statement timeout 5 s, connect timeout 3 s).
- One client only: the web app. Plain accessible styling until Grok's design is approved.
- Every ADK API is checked against the installed ADK version and current docs before use. ADK is pinned to one exact version; it ships about weekly and minor releases have carried breaking changes, so each upgrade is its own reviewed change with the release notes read.
- ADK's own session tables live in a separate PostgreSQL schema named `adk`, never mixed with the books, and nothing queries their JSON columns directly (new ADK tables use `json`, not `jsonb`).

## Research: Google GEAR and the state of ADK (checked 3 Dec 2026)

A multi-source research run with three-way checking of each claim, plus a direct read of Google's GEAR pages.

**GEAR**, read directly from Google's own pages on 3 Dec 2026 (`developers.google.com/program/gear`, its FAQ and Get Certified pages, and the Google Skills path pages), after Faaiz allowed those two sites for this session:

- **What it is.** Google's AI skilling programme inside the Google Developer Program, "designed to help builders, developers, line-of-business leaders, and IT decision-makers to learn, build, and deploy enterprise-grade AI agents". The FAQ expands GEAR as "Gemini Enterprise Agent Ready"; the main page now says "Gemini Agent Ready". Same programme.
- **Cost.** "Joining GEAR is completely free."
- **What members get.** 35 learning credits every month on Google Skills for courses and hands-on labs. Google Cloud customers and partners can get the content at no cost through Google Skills for Organizations or for Partners.
- **Learning paths, grouped by goal:**
  - Learn: "Introduction to Agents and Google's Agent Ecosystem".
  - Build: "Develop Agents with Agent Development Kit (ADK)" (environment, agent logic, tools, memory, MCP; ends in a skill-badge lab); "Build High-Performance Multi-Agent Systems" (ADK, MCP, A2A); "Govern and Secure Enterprise Agents" (guardrails with callbacks, secure perimeters, monitoring); "Deploy Production-Ready Agents" (deploying ADK agents to Vertex AI Agent Engine and Cloud Run, session state, MCP and A2A; ends in a skill-badge challenge lab).
  - Codelabs, including "Getting Started with MCP, ADK and A2A" and "Building ADK Agents with Skills and Tools".
- **Get Certified.** A no-cost cohort towards the new Professional Agentic Architect certification, only for employees of Google Cloud customers with a Google Workspace corporate account. The current special edition takes applications until 9 Dec 2026, with a live session in the week of 1 Feb 2027. Personal email accounts cannot apply.
- **What it is not:** it gives learning credits for labs, not cloud credits to run Profit OS, and it is training, not a product to build on. It does not change the architecture.
- **Most useful to this build:** the ADK path before Plan 2, "Govern and Secure Enterprise Agents" before Plan 2's callbacks, and "Deploy Production-Ready Agents" before Plan 6, since it covers the Cloud Run versus Agent Engine choice this plan still has open.

**Cloud credits** come from a different programme, Google for Startups Cloud. Its AI tier is for venture-funded startups (up to $350,000 over two years; amounts corroborated from snippets, not read in place). Agencies, consultancies and dev shops are excluded and credits cannot be shared, so the company that owns Profit OS would apply, not a studio on a client's behalf. A company with no outside funding probably does not qualify for the AI tier; what else is open to it is an open question.

**ADK Python**, from its release notes:

- Latest release 2.15.1 (25 Nov 2026), on the 2.x line; releases roughly weekly.
- Evaluation is no longer experimental. `adk eval` can run each case several times (`--num_runs`) and judge "succeeds every run" (pass^k) as well as "succeeds at least once" (pass@k). An evaluation set that runs zero cases now fails instead of passing silently.
- Tool confirmation (pause for the user's approval) and screening of tool output before the model sees it both exist as built-in mechanisms.
- A2A is declared stable. Agent Engine deploys accept a dedicated service account.

**Still open:** whether Google recommends Cloud Run or Agent Engine for one tool-using agent, whether Agent Engine and the needed Gemini models (including audio) are available in `asia-south1`, and Google's own written guidance on prompt injection from documents. Plan 6 must answer the first two before choosing; the design assumes Cloud Run.

**What changes in this plan**

- Plan 1: nothing in the books changes. One addition, already in Global Constraints: ADK's tables go in their own `adk` schema.
- Plan 2: pin ADK exactly; the evaluation gate for anything that prepares entries is "right on every one of 5 runs" (pass^k), not once; reading-only questions may use pass@k. Posting stays outside the agent entirely, so ADK's tool confirmation is not what guards the books; it may be used for `save_rule`.
- Plan 4: Reader output is screened in `after_tool_callback` as data from a document before the accountant sees it.
- Before Plan 2, whoever will build or review the agent takes GEAR's ADK path and its "Govern and Secure Enterprise Agents" path; before Plan 6, its "Deploy Production-Ready Agents" path. All free.

## Review Focus

Inputs the design implies that are most likely to bite an owner, each pinned to a test in the task that owns the code:

1. The owner taps "All correct" on two devices at the same moment → entries post exactly once and both taps get the same answer (Task 8, `test_concurrent_approval_posts_once`).
2. A request carries another business's record id in its body (an account, party or batch id) → refused exactly like a missing record, nothing written (Task 3 and Task 10, `test_foreign_ids_in_body_are_not_found`).
3. The owner's access to a business is removed while a batch is waiting → approval is refused and nothing posts (Task 8, `test_removed_member_cannot_approve`).
4. A sale is entered at 11:50 pm India time while the server clock is on the previous UTC day → it lands on the owner's calendar day (Task 2, `test_local_day_just_before_midnight_ist`).
5. The same customer is spoken as "Ravi", "ravi " and "RAVI" → one party, not three (Task 6, `test_party_names_match_ignoring_case_and_spaces`).

---

## Plan 1: Books and posting

### File structure

```
profit-os/
  README.md  AGENTS.md  docs/design.md
  pyproject.toml  alembic.ini  docker-compose.yml  .github/workflows/ci.yml
  scripts/check_tests_collected.py
  api/profitos/
    config.py        settings from environment
    db.py            engine, tenant_session, system_session
    money.py         paise parsing and formatting
    period.py        local day, Period, financial year
    models/          one file per group: identity.py ledger.py parties.py papers.py prepared.py
    identity.py      users, businesses, membership
    chart.py         default chart of accounts
    ledger.py        post_journal, reverse_journal, trial_balance
    parties.py       parties, items, allocation, balances
    prepared.py      batches, prepared entries
    approval.py      approve_batch
    jobs/nightly_check.py
    web/app.py  web/auth.py  web/routes_business.py  web/routes_batches.py
  api/migrations/versions/
  api/tests/         mirrors the modules; golden/ holds golden files
```

### Task 1: Repository, tooling and CI

**Files:**
- Create: `README.md`, `AGENTS.md`, `docs/design.md`, `pyproject.toml`, `docker-compose.yml`, `alembic.ini`, `.github/workflows/ci.yml`, `scripts/check_tests_collected.py`, `api/profitos/config.py`, `api/profitos/db.py`, `api/profitos/web/app.py`
- Test: `api/tests/test_health.py`, `api/tests/conftest.py`

**Interfaces:**
- Produces: `config.Settings` with `database_url`, `owner_database_url`, `statement_timeout_ms=5000`, `connect_timeout_s=3`; `db.system_session() -> ContextManager[Session]` (connects as the table-owning role, for migrations and jobs only); `web.app.create_app() -> FastAPI`; pytest fixtures `db` (migrated empty database, truncated per test) and `client` (FastAPI test client).

- [ ] **Step 1:** Create the repo skeleton. `AGENTS.md` states: no secrets committed, no deploy without Faaiz's approval, the Global Constraints above. `docker-compose.yml` runs `postgres:16` with two roles: `profitos_owner` (owns tables) and `profitos_app` (no ownership, no `BYPASSRLS`).
- [ ] **Step 2:** Write the failing tests.

```python
def test_health_ok(client):
    r = client.get("/health")
    assert r.status_code == 200 and r.json() == {"status": "ok", "database": "ok"}

def test_health_reports_database_down_within_timeout(client, broken_database):
    t = time.monotonic(); r = client.get("/health")
    assert r.status_code == 503 and r.json()["database"] == "down"
    assert time.monotonic() - t < 5
```

- [ ] **Step 3:** Run `uv run pytest api/tests/test_health.py -v`. Expected: FAIL, app not defined.
- [ ] **Step 4:** Implement `create_app()` with `GET /health` running `SELECT 1` under the configured timeouts.
- [ ] **Step 5:** Write `scripts/check_tests_collected.py`: runs `pytest --collect-only -q`, exits 1 naming any `test_*.py` under `api/tests` that contributed zero tests.
- [ ] **Step 6:** `ci.yml` on push and pull request: PostgreSQL 16 service, `uv sync`, `ruff check`, `alembic upgrade head`, `python scripts/check_tests_collected.py`, `pytest`.
- [ ] **Step 7:** Run `uv run pytest -v`. Expected: 2 passed. Commit: `chore: repository, health check and CI`.

### Task 2: Money and period helpers

**Files:**
- Create: `api/profitos/money.py`, `api/profitos/period.py`
- Test: `api/tests/test_money.py`, `api/tests/test_period.py`

**Interfaces:**
- Produces: `money.to_paise(text: str) -> int` (raises `ValueError`); `money.format_inr(paise: int) -> str`; `period.Period(start: date, end: date)` frozen dataclass, end excluded; `period.local_day(tz: str, now: datetime) -> date`; `period.financial_year(d: date, start_month: int = 4) -> Period`; `period.utc_bounds(p: Period, tz: str) -> tuple[datetime, datetime]`.

- [ ] **Step 1:** Write the failing tests.

```python
@pytest.mark.parametrize("text,paise", [
    ("12,000", 1_200_000), ("₹6,000.50", 600_050), ("1,20,000", 12_000_000),
    ("1.5 lakh", 15_000_000), ("2 crore", 2_000_000_000), ("40k", 4_000_000),
    ("40 hazaar", 4_000_000), ("0.005", 1), ("0.004", 0)])
def test_to_paise(text, paise): assert to_paise(text) == paise

@pytest.mark.parametrize("bad", ["", "abc", "-", "1.2.3", "12 dozen"])
def test_to_paise_rejects(bad):
    with pytest.raises(ValueError): to_paise(bad)

def test_format_inr_uses_indian_grouping():
    assert format_inr(12_000_000) == "₹1,20,000"
    assert format_inr(600_050) == "₹6,000.50"
    assert format_inr(-750_000) == "−₹7,500"

def test_thousand_one_paisa_amounts_total_exactly():
    assert sum(to_paise("0.01") for _ in range(1000)) == 1000

def test_local_day_just_before_midnight_ist():
    now = datetime(2026, 12, 2, 18, 20, tzinfo=UTC)      # 23:50 IST on 2 Dec
    assert local_day("Asia/Kolkata", now) == date(2026, 12, 2)
    assert local_day("Asia/Kolkata", now + timedelta(minutes=15)) == date(2026, 12, 3)

def test_financial_year():
    assert financial_year(date(2026, 12, 3)) == Period(date(2026, 4, 1), date(2027, 4, 1))
    assert financial_year(date(2026, 3, 31)) == Period(date(2025, 4, 1), date(2026, 4, 1))

def test_utc_bounds_cover_whole_local_days():
    lo, hi = utc_bounds(Period(date(2026, 12, 2), date(2026, 12, 3)), "Asia/Kolkata")
    assert lo == datetime(2026, 12, 1, 18, 30, tzinfo=UTC) and hi == lo + timedelta(days=1)
```

- [ ] **Step 2:** Run both test files. Expected: FAIL, modules missing.
- [ ] **Step 3:** Implement with `decimal.Decimal` and `ROUND_HALF_UP` (no floats) and `zoneinfo`.
- [ ] **Step 4:** Run. Expected: all pass. Commit: `feat: money and period helpers`.

### Task 3: Owners, businesses, membership and isolation

**Files:**
- Create: `api/profitos/models/identity.py`, `api/profitos/identity.py`, `api/migrations/versions/0001_identity.py`
- Modify: `api/profitos/db.py`
- Test: `api/tests/test_identity.py`, `api/tests/test_isolation_db.py`, `api/tests/conftest.py` (fixtures `owner_a`, `owner_b`, `business_a`, `business_b`)

**Interfaces:**
- Produces: tables `app_user(id, phone unique, name)`, `business(id, name, currency default 'INR', timezone default 'Asia/Kolkata', fy_start_month default 4, gst_registered, gstin)`, `membership(user_id, business_id, role default 'owner', revoked_at)`; `db.tenant_session(user_id: UUID) -> ContextManager[Session]` (connects as `profitos_app`, runs `SET LOCAL app.user_id`); SQL function `app_businesses() -> setof uuid` returning the caller's non-revoked businesses, used by every later policy as `business_id IN (SELECT app_businesses())`; `identity.create_user(session, phone, name) -> AppUser`; `identity.create_business(session, owner_id, name, **settings) -> Business` (creates the membership in the same transaction); `identity.list_businesses(session) -> list[Business]`; `identity.revoke_membership(session, user_id, business_id) -> None`; `identity.NotFound`.

- [ ] **Step 1:** Write the failing tests.

```python
def test_owner_sees_only_own_businesses(owner_a, owner_b, business_a, business_b):
    with tenant_session(owner_a.id) as s:
        assert [b.id for b in list_businesses(s)] == [business_a.id]

def test_other_business_reads_as_missing(owner_b, business_a):
    with tenant_session(owner_b.id) as s:
        assert s.get(Business, business_a.id) is None

def test_cannot_write_into_other_business(owner_b, business_a):
    with tenant_session(owner_b.id) as s, pytest.raises(DBAPIError):
        s.execute(update(Business).where(Business.id == business_a.id).values(name="x")); s.flush()
        s.execute(insert(Membership).values(user_id=owner_b.id, business_id=business_a.id))

def test_revoked_membership_hides_business(owner_a, business_a):
    with system_session() as s: revoke_membership(s, owner_a.id, business_a.id)
    with tenant_session(owner_a.id) as s: assert list_businesses(s) == []

def test_session_without_user_sees_nothing(business_a):
    with raw_app_session() as s: assert s.scalars(select(Business)).all() == []

def test_failed_business_creation_leaves_nothing(owner_a, monkeypatch):
    # force membership insert to fail; assert no business row remains
```

- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Write migration 0001: tables, `app_businesses()`, `ENABLE` and `FORCE ROW LEVEL SECURITY` on `business` and `membership`, policies for select/insert/update, grants to `profitos_app`. Implement `tenant_session` and the identity functions.
- [ ] **Step 4:** Add `api/tests/test_isolation_db.py::test_every_business_table_has_rls`: queries `pg_class` and fails for any table having a `business_id` column without forced row-level security. This test guards every later migration.
- [ ] **Step 5:** Run. Expected: all pass. Commit: `feat: owners, businesses and row-level isolation`.

### Task 4: Accounts and the ledger tables

**Files:**
- Create: `api/profitos/models/ledger.py`, `api/profitos/chart.py`, `api/migrations/versions/0002_ledger.py`
- Test: `api/tests/test_ledger_schema.py`, `api/tests/test_chart.py`

**Interfaces:**
- Produces: tables `account(id, business_id, code, name, type in asset|liability|equity|income|expense, role nullable, active)`, `journal_txn(id, business_id, txn_date, description, idempotency_key, body_hash, source, reverses_txn_id nullable, created_by, created_at)` unique on `(business_id, idempotency_key)`, `journal_entry(id, business_id, txn_id, line_no, account_id, amount_paise bigint, party_id, item_id, quantity numeric, unit, rate_paise)`; debit positive, credit negative; `chart.create_default_chart(session, business_id, gst_registered: bool) -> dict[str, UUID]` keyed by role. Roles: `cash`, `bank`, `receivables`, `payables`, `sales`, `purchases`, `expenses_general`, `salary`, `staff_advances`, `owner_capital`, `owner_drawings`, `opening_balance_equity`, and when GST-registered `cgst_input`, `sgst_input`, `igst_input`, `cgst_output`, `sgst_output`, `igst_output`.

- [ ] **Step 1:** Write the failing tests (rows inserted with raw SQL through `system_session`).

```python
def test_unbalanced_txn_rejected_at_commit(business_a):      # +100 and -99 → IntegrityError on commit
def test_balanced_txn_commits(business_a):                   # +100 and -100 → ok
def test_zero_amount_line_rejected(business_a):              # CHECK amount_paise <> 0
def test_posted_entry_cannot_be_updated(business_a):         # UPDATE journal_entry → error
def test_posted_entry_cannot_be_deleted(business_a):         # DELETE journal_entry / journal_txn → error
def test_entry_account_must_belong_to_same_business(business_a, business_b):
def test_default_chart_has_every_role(business_a):
    roles = create_default_chart(s, business_a.id, gst_registered=False)
    assert {"cash","bank","receivables","payables","sales","purchases","expenses_general",
            "salary","staff_advances","owner_capital","owner_drawings","opening_balance_equity"} <= roles.keys()
    assert "cgst_input" not in roles
def test_gst_business_gets_six_tax_accounts(business_a):
```

- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Write migration 0002: a `DEFERRABLE INITIALLY DEFERRED` constraint trigger on `journal_entry` asserting `sum(amount_paise) = 0` per `txn_id`; `BEFORE UPDATE OR DELETE` triggers raising on both ledger tables; composite foreign keys `(business_id, account_id)` so a line cannot point across businesses; row-level security policies using `app_businesses()`. Implement `create_default_chart`.
- [ ] **Step 4:** Run, including `test_every_business_table_has_rls`. Expected: all pass. Commit: `feat: ledger tables with balance and immutability enforced in the database`.

### Task 5: The single write path

**Files:**
- Create: `api/profitos/ledger.py`
- Test: `api/tests/test_ledger_posting.py`

**Interfaces:**
- Consumes: Task 4 tables and roles.
- Produces:

```python
@dataclass(frozen=True)
class Line:
    account_id: UUID; amount_paise: int
    party_id: UUID | None = None; item_id: UUID | None = None
    quantity: Decimal | None = None; unit: str | None = None; rate_paise: int | None = None

def post_journal(session, *, business_id: UUID, txn_date: date, description: str,
                 lines: Sequence[Line], idempotency_key: str, source: str,
                 created_by: UUID, reverses_txn_id: UUID | None = None) -> JournalTxn
def reverse_journal(session, txn_id: UUID, *, reason: str, idempotency_key: str, created_by: UUID) -> JournalTxn
def trial_balance(session, business_id: UUID, as_of: date | None = None) -> dict[UUID, int]
class Unbalanced(ValueError); class IdempotencyConflict(Exception); class InactiveAccount(ValueError)
```

- [ ] **Step 1:** Write the failing tests.

```python
def test_post_writes_lines_in_order(...)                     # line_no 1..n, amounts as given
def test_unbalanced_lines_raise_before_touching_database(...) # Unbalanced, no rows
def test_fewer_than_two_lines_rejected(...)
def test_same_key_same_body_returns_existing_txn(...)        # one journal_txn row, same id back
def test_same_key_different_body_conflicts(...)              # IdempotencyConflict
def test_inactive_account_rejected(...)
def test_post_then_reverse_nets_to_zero(...):
    assert all(v == 0 for v in trial_balance(s, business_a.id).values())
def test_reversal_links_to_original_and_original_unchanged(...)
def test_reversing_twice_conflicts(...)                      # a txn can be reversed once
def test_trial_balance_sums_to_zero_after_many_posts(...)
def test_amount_beyond_bigint_rejected(...)                  # ValueError, not a database error
```

- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. `body_hash` is SHA-256 over the canonical JSON of date, description and lines. Idempotency uses `INSERT ... ON CONFLICT (business_id, idempotency_key) DO NOTHING RETURNING id`, then compares `body_hash` on conflict. This module is the only place in the codebase that inserts into the ledger tables.
- [ ] **Step 4:** Add `api/tests/test_single_write_path.py`: scans `api/profitos` and fails if `JournalTxn(`, `JournalEntry(` or `insert(Journal` appears outside `ledger.py` and `models/`.
- [ ] **Step 5:** Run. Expected: all pass. Commit: `feat: single idempotent write path and reversal`.

### Task 6: Parties, items and what is owed

**Files:**
- Create: `api/profitos/models/parties.py`, `api/profitos/parties.py`, `api/migrations/versions/0003_parties.py`
- Test: `api/tests/test_parties.py`

**Interfaces:**
- Produces: tables `party(id, business_id, name, name_key, kind in customer|supplier|staff|other, nicknames text[], phone)` unique on `(business_id, kind, name_key)`; `item(id, business_id, name, name_key, shorthand text[], unit, usual_rate_paise)`; `allocation(id, business_id, payment_entry_id, settled_entry_id, amount_paise > 0)`; functions `get_or_create_party(session, business_id, name, kind) -> tuple[Party, bool]`, `find_party(session, business_id, spoken: str, kind=None) -> list[Party]` (matches name and nicknames), `party_balance(session, party_id, as_of=None) -> int` (positive = they owe the business), `open_items(session, party_id) -> list[OpenItem]` oldest first, `allocate_oldest_first(session, payment_entry_id, party_id, amount_paise) -> int` (returns the unallocated remainder), `delete_party(session, party_id)` raising `PartyHasBalance`; `name_key(text) -> str` (Unicode NFKC, casefold, collapse whitespace).

- [ ] **Step 1:** Write the failing tests.

```python
def test_party_names_match_ignoring_case_and_spaces(...):
    a, made1 = get_or_create_party(s, b, "Ravi", "customer")
    c, made2 = get_or_create_party(s, b, "  RAVI ", "customer")
    assert a.id == c.id and made1 and not made2
def test_find_party_by_nickname(...)
def test_same_name_as_customer_and_supplier_are_two_parties(...)
def test_balance_is_computed_from_entries(...)               # credit sale 12,000 then receipt 5,000 → 700_000
def test_allocate_oldest_first(...):                         # dues 3,000 (older) and 4,500; receipt 5,000
    assert [i.remaining for i in open_items(s, suresh)] == [250_000]   # 3,000 cleared, 2,500 left of 4,500
def test_receipt_larger_than_dues_leaves_remainder(...)      # returns remainder, party balance negative
def test_allocation_cannot_exceed_either_side(...)
def test_party_with_balance_cannot_be_deleted(...)           # PartyHasBalance
def test_party_in_other_business_reads_as_missing(...)
```

- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Write migration 0003 with policies; implement. `party_balance` sums `journal_entry.amount_paise` for the party on the receivables and payables accounts; there is no stored balance column.
- [ ] **Step 4:** Run. Expected: all pass. Commit: `feat: parties, items and allocation of payments to dues`.

### Task 7: Papers, batches and prepared entries

**Files:**
- Create: `api/profitos/models/papers.py`, `api/profitos/models/prepared.py`, `api/profitos/prepared.py`, `api/migrations/versions/0004_prepared.py`
- Test: `api/tests/test_prepared.py`

**Interfaces:**
- Consumes: `ledger.Line`.
- Produces: tables `paper(id, business_id, storage_path, sha256, media_type, page_count, sent_at)`; `batch(id, business_id, sent_text, status in OPEN|APPROVED, summary jsonb, created_by, approved_by, approved_at)`; `batch_paper(batch_id, paper_id)`; `prepared_entry(id, business_id, batch_id, line_no, kind, status in PREPARED|UNSURE|APPROVED|SUPERSEDED, entry_date, description, lines jsonb, findings jsonb, extraction jsonb, model_version, prompt_version, supersedes_id, review_diff jsonb, posted_txn_id)`. `KINDS = {"sale","purchase","expense","payment_received","payment_made","salary_paid","staff_advance","owner_put_in","owner_took_out","transfer","opening_balance"}`.

```python
@dataclass(frozen=True)
class Proposed:
    kind: str; entry_date: date; description: str; lines: Sequence[Line]
    findings: Sequence[str] = (); extraction: dict | None = None
def create_batch(session, business_id, created_by, sent_text: str, paper_ids: Sequence[UUID] = ()) -> Batch
def add_prepared(session, batch_id, proposed: Proposed, *, unsure: bool = False) -> PreparedEntry
def change_prepared(session, entry_id, proposed: Proposed, changed_by: UUID) -> PreparedEntry
def register_paper(session, business_id, storage_path, sha256, media_type, page_count) -> tuple[Paper, bool]
```

- [ ] **Step 1:** Write the failing tests.

```python
def test_prepared_entry_does_not_touch_ledger(...)           # journal_txn count stays 0
def test_unbalanced_proposal_is_stored_as_unsure_with_finding(...)
def test_unknown_kind_rejected(...)
def test_payment_cannot_be_on_credit(...)                    # payment_received with no cash/bank line → ValueError
def test_credit_entry_needs_a_party(...)                     # receivables/payables line without party_id → ValueError
def test_change_supersedes_and_records_diff(...)             # old SUPERSEDED, new PREPARED, review_diff set
def test_cannot_change_approved_entry(...)
def test_same_paper_sent_twice_is_one_paper(...)             # same sha256 → (paper, False)
def test_cannot_add_to_approved_batch(...)
```

- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Write migration 0004 with policies; implement. Rows are never deleted.
- [ ] **Step 4:** Run. Expected: all pass. Commit: `feat: papers, batches and prepared entries`.

### Task 8: Approve and post

**Files:**
- Create: `api/profitos/approval.py`, `api/tests/golden/` (one `.json` in, one `.txt` out per kind)
- Test: `api/tests/test_approval.py`, `api/tests/test_approval_golden.py`

**Interfaces:**
- Consumes: `post_journal`, `Proposed`, `allocate_oldest_first`.
- Produces:

```python
@dataclass(frozen=True)
class Approval: batch_id: UUID; posted_txn_ids: list[UUID]; skipped_unsure: list[UUID]; already_approved: bool
class BatchNotPostable(Exception): line_no: int; reason: str
def approve_batch(session, batch_id: UUID, approved_by: UUID) -> Approval
```

- [ ] **Step 1:** Write the failing tests.

```python
def test_approve_posts_every_prepared_entry_once(...)        # idempotency_key == f"prepared:{entry.id}"
def test_unsure_entries_are_left_out(...)                    # stay UNSURE, listed in skipped_unsure
def test_second_approval_changes_nothing(...)                # already_approved True, same txn ids
def test_concurrent_approval_posts_once(...):                # two threads, two sessions
    assert count(journal_txn) == n and results[0].posted_txn_ids == results[1].posted_txn_ids
def test_one_bad_entry_blocks_whole_batch(...):              # entry 2 uses an inactive account
    with pytest.raises(BatchNotPostable) as e: approve_batch(...)
    assert e.value.line_no == 2 and count(journal_txn) == 0 and batch.status == "OPEN"
def test_removed_member_cannot_approve(...)                  # revoke, then approve → NotFound, nothing posted
def test_other_owner_cannot_approve(...)                     # NotFound
def test_collection_is_allocated_to_oldest_dues(...)         # payment_received → allocation rows
def test_quarry_message_end_to_end(...):
    # prepared: Ravi sale 2 loads × ₹6,000, ₹5,000 UPI, ₹7,000 due; Suresh pays ₹3,000 on old ₹7,500
    assert party_balance(s, ravi) == 700_000 and party_balance(s, suresh) == 450_000
    assert account_total(s, "sales") == -1_200_000 and account_total(s, "bank") == 800_000
```

Golden files, one per kind in `KINDS`: `test_golden[kind]` loads `golden/<kind>.json`, approves, and compares the posted lines rendered as `line_no account_role amount_paise party` text to `golden/<kind>.txt` byte for byte.

- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement in one transaction: `SELECT ... FOR UPDATE` on the batch, re-check each entry (status, accounts active, balanced), post, mark entries and batch APPROVED with who and when. Any failure raises and the transaction rolls back whole.
- [ ] **Step 4:** Run. Expected: all pass. Commit: `feat: approve a batch and post it, all or nothing`.

### Task 9: Nightly books check

**Files:**
- Create: `api/profitos/jobs/nightly_check.py`
- Test: `api/tests/test_nightly_check.py`

**Interfaces:**
- Produces: `check_all(session) -> list[Finding]` with `Finding(business_id, check in {"trial_balance","receivables_control","payables_control"}, detail)`; `python -m profitos.jobs.nightly_check` exits 0 with no findings, 1 otherwise, printing one line per finding (no party names or amounts in logs beyond the difference).

- [ ] **Step 1:** Write the failing tests.

```python
def test_clean_books_have_no_findings(...)
def test_party_balances_must_equal_receivables_account(...)  # a receivables line with no party → finding
def test_job_covers_every_business(...)                      # runs through system_session, sees A and B
def test_exit_code_is_one_when_a_check_fails(...)
```

- [ ] **Step 2:** Run. Expected: FAIL. **Step 3:** Implement. **Step 4:** Run. Expected: pass. Commit: `feat: nightly books check`.

### Task 10: API and the cross-business suite

**Files:**
- Create: `api/profitos/web/auth.py`, `api/profitos/web/routes_business.py`, `api/profitos/web/routes_batches.py`
- Modify: `api/profitos/web/app.py`
- Test: `api/tests/test_api.py`, `api/tests/test_isolation_api.py`

**Interfaces:**
- Produces: `auth.current_user` dependency behind `auth.Verifier` protocol (`verify(token: str) -> str` returning a phone number); `auth.DevVerifier` enabled only when `PROFITOS_ENV=dev|test`, refused at start-up otherwise (Plan 6 adds the Identity Platform verifier). Routes, all amounts as integer paise:
  - `GET /me`, `GET /businesses`, `POST /businesses`
  - `GET /businesses/{bid}/accounts`, `GET /businesses/{bid}/parties`, `GET /businesses/{bid}/parties/{pid}`
  - `POST /businesses/{bid}/batches` (internal for now: accepts `sent_text` and proposed entries; Plan 2 replaces the caller with the pipeline)
  - `GET /businesses/{bid}/batches/{id}`, `POST /businesses/{bid}/batches/{id}/approve`
  - `PUT /businesses/{bid}/prepared/{id}`
  - `GET /businesses/{bid}/trial-balance`

- [ ] **Step 1:** Write the failing tests.

```python
def test_create_business_then_see_it(client_a)
def test_batch_create_approve_roundtrip(client_a)           # balances visible afterwards
def test_double_approve_returns_same_result(client_a)
def test_amounts_must_be_integers(client_a)                 # 12000.5 → 422
def test_dev_verifier_refused_outside_dev(monkeypatch)      # create_app() raises with PROFITOS_ENV=prod

# test_isolation_api.py
def test_every_business_route_is_not_found_for_other_owner(client_b, seeded_a):
    for method, path in all_routes_with(bid=seeded_a.business, ids=seeded_a.ids):
        assert client_b.request(method, path, json={}).status_code == 404
def test_foreign_ids_in_body_are_not_found(client_b, seeded_a, business_b):
    # B posts a batch into B's own business whose lines name A's account and A's party
    r = client_b.post(f"/businesses/{business_b.id}/batches", json=batch_using(seeded_a))
    assert r.status_code == 404 and count(prepared_entry, business_b.id) == 0
def test_route_list_is_complete(app):
    # fails when a route containing {bid} is added without appearing in all_routes_with
```

- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Implement. Every handler opens `tenant_session(current_user.id)`; a record the policy hides and a record that does not exist both return 404 with the same body.
- [ ] **Step 4:** Run the whole suite and `python scripts/check_tests_collected.py`. Expected: all pass, no empty test files.
- [ ] **Step 5:** Commit: `feat: API over the books with cross-business suite`. Open a draft pull request.

### Plan 1 is done when

All suites are green in CI; `docker compose up`, `alembic upgrade head` and the README's five `curl` commands create a business, post the quarry example through a batch approval and show Ravi owing ₹7,000 and Suresh ₹4,500; the nightly check exits 0.

---

## Plans 2–6: what each must contain

Written in full when reached. Fixed now so nothing from the design is lost:

**Plan 2, the accountant, typed.** Verify ADK APIs against the installed version first. One accountant `LlmAgent` with tools `find_party`, `find_item`, `prepare_entries(happenings)`, `change_prepared`, and no posting tool. `Happening` schema (kind, party as spoken, item, quantity, unit, rate, amount, how paid, paid now, against this sale or old balance, date, unsure-of). `prepare_entries` is plain code over Plan 1's `add_prepared`: matching, quantity × rate, part-paid split, oldest-dues allocation, duplicate and total checks, summary figures. Callbacks: business from server state, argument validation, 12 tool calls per message, daily usage budget per owner, reply number check with template fallback. Evaluation also scores tool calls and that reply figures equal tool results. Conversation screen with summary, "All correct", "Change". Evaluation set in English (version one's only language), with the money words owners drop into English sentences: the quarry message, day totals, "40k", lakh and crore, *hazaar*, *kadathil*, *udhaar*; run by `adk eval` and pytest. Word list rebuilt from the old product's language pack as plain data.

**Plan 3, setup and learning.** `save_profile_section` and `save_rule` tools on the accountant; profile, items, units, usual rates; opening balances as prepared entries; rules saved after "only this one, or remember for similar?"; rules visible and deletable; stored acceptance at first run; "which books am I in" on every screen with a re-checked switch.

**Plan 4, papers and voice.** Rasterise PDFs; paper-kind step before reading; Reader with per-field confidence and no tools; double read with disagreement flags; statements page by page off the request; UTR matching; "not yet matched to a bank statement"; poisoned-paper suite as a pass/fail gate; hold-to-talk, transcript shown, read-aloud; measured, not gated, accuracy on Faaiz's real documents.

**Plan 5, one place.** All-businesses view; tabs; the figure catalogue with a stated period on every answer; `ask_metric` and `draft_reminder` tools on the accountant; staff, attendance, advances, salary due; spreadsheet export with papers; download-everything and delete-account; the walk-every-figure trust test; Grok's approved premium design applied (brief: design section 13); start the brief with Grok now so it is ready by then.

**Plan 6, Google Cloud.** Only after Faaiz approves a project and spend. Three projects, least-privilege service accounts, Cloud Run, Cloud SQL, private bucket, Secret Manager, Identity Platform phone sign-in behind `auth.Verifier`, Cloud Tasks, tracing, daily backups in India with a stated expiry, budget alerts, a deploy checklist and rollback.

## Only Faaiz can do

Say yes to the design as a whole and choose how the build is run. Get the premium design made by Grok from the brief and approve one direction. Check the 30,000 Google Cloud credits: which project and billing account, when they expire, and that they cover Gemini on Vertex AI. Collect real bills, statements, khata pages and voice notes for Plan 4. Have a CA look at the default chart of accounts, the export layout and the Rule 46(8) reading. Have a lawyer look at privacy and terms before real users. Approve any cloud project use, spend or deploy.
