# DESIGN.md: Northstar Ceramics Enquiry Desk (DEMO-001)
Version: DEMO-001-DESIGN v1.3 (supersedes v1.2, kept as DESIGN-v1.2.md; earlier versions kept as DESIGN-v1.1.md and DESIGN-v1.0.md). Reconciled with ACCEPTANCE-rev1.md (sha bc2a9930…588a); where they differ on seed, count, export or technical semantics, the addendum wins. · Owner: figma bro (creative-director) · Skill: faai-grok-design-direction v1.0.0

## Premise
A calm workbench made of glazed clay: warm unglazed-clay paper, kiln-red for actions and a single ledger column, so staff can see at a glance who still needs a reply.

## Layout hierarchy
1. **Demo bar** (sticky, top, full width): "DEMO · synthetic data only · nothing is sent". Then a **Reset demo data** button on the right.
2. **Header**: "Northstar Ceramics · Enquiry Desk" (h1), plus **Export CSV** (secondary).
3. **Status counts row**: three count chips (New, Contacted and Booked) showing status totals over all records. Each one is a button that filters the list, with aria-pressed when active. At the end of the row, separate text in --muted reads "Showing {visible} of {total}" (aria-live="polite").
4. **Toolbar**: a search input (label "Search enquiries") and a source select (label "Source": All, Email, Instagram, Phone, Walk-in). Then **Add enquiry** (primary).
5. **Main**, two columns on desktop:
   - Left (40%): the **List**.
   - Right (60%): the **Detail** panel, which holds the selected enquiry, status controls, the follow-up preview and the CRM sync panel.
6. **Add enquiry form**: a panel that replaces the Detail column while it's open, with Cancel to go back. No modal, so focus stays simple.

## Tokens
Colour (ink, clay, white-on-clay, new and booked are QA-recomputed; other ratios are design estimates against the surface they sit on; the implementer must verify each one reaches at least 4.5:1 and flag any that miss):
| Token | Hex | Use | Contrast |
|---|---|---|---|
| --bg | #F6F1EA | page | — |
| --surface | #FFFFFF | cards, panels | — |
| --ink | #2B211C | body text | 13.98:1 on bg |
| --muted | #6B5D53 | meta text | 5.6:1 on bg |
| --line | #D9CFC4 | decorative borders only (panels, dividers); never on form controls | — |
| --control-border | #6B5D53 (= --muted) | input, select and secondary button borders | 5.6:1 on surface (meets 3:1) |
| --clay | #A4432A | primary button bg, focus, links | 5.47:1 on bg; white on clay 6.15:1 |
| --demo-bg | #2B211C / --demo-fg #F6F1EA | demo bar | 13.98:1 |
| --new | #1F4E79 | New badge text on #E6EEF6 | 7.39:1 |
| --contacted | #7A4B00 | Contacted badge text on #FBF0DC | 6.5:1 |
| --booked | #2F6B3A | Booked badge text on #E5F2E7 | 5.54:1 |
| --error | #B3261E | error text/border on surface | 6.5:1 |
| --conflict | #7A4B00 on #FBF0DC | conflict banner | 6.5:1 |
| --success | #2F6B3A on #E5F2E7 | success banner | 5.54:1 |

Status never relies on colour alone, because every badge also shows its word.
Spacing (4px scale): --s1 4, --s2 8, --s3 12, --s4 16, --s5 24, --s6 32, --s7 48.
Radius: --r-sm 4 (inputs, badges), --r-md 8 (cards, panels), --r-pill 999 (count chips). Shadow: none. Panels use a 1px solid --line border.

## Typography (system fonts only)
- Font: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. Numbers and IDs use `ui-monospace, "SF Mono", Consolas, monospace`.
- Scale: h1 24/32 600 · h2 18/26 600 · body 15/22 400 · meta 13/18 400 (muted) · badge 12/16 600 uppercase, letter-spacing .04em.
- Event IDs, times and counts use the monospace font with `font-variant-numeric: tabular-nums`.

## Components
- **List row**: name (body, 600), then workshop · source on one line (meta), then the received time (mono meta) and the status badge on the right. The list is a `role="listbox"` labelled "Enquiries"; each row is `role="option"` with aria-selected. Roving tabindex: only the active row has tabindex="0", others "-1". The selected row gets a 3px --clay left border.
- **Status control**: a segmented group of 3 radio buttons (New, Contacted, Booked) inside a `<fieldset>` whose legend reads "Status". Only the next step is enabled: New can move to Contacted, and Contacted can move to Booked. Backward and skip options are disabled. Booked is terminal, so all options are disabled and a meta note reads "Booked is final." A change saves at once and updates the counts, but only after storage succeeds (see Storage).
- **Follow-up preview**: a read-only `<pre>`-style box with this fixed label above it: **"Template preview — not AI-generated; not sent"**. It has no send button. The only action is **Copy text**, which uses `navigator.clipboard.writeText` (local clipboard only, no network call); if unavailable it selects the text and shows "Press Ctrl/Cmd+C to copy."
  - Template (exact, one per status; variables: {firstName} = name up to the first space, {workshop}, {receivedDate} = DD MMM YYYY):
    - New: "Hi {firstName}, thanks for your enquiry about {workshop} on {receivedDate}. We'll confirm dates and availability shortly. — Northstar Ceramics"
    - Contacted: "Hi {firstName}, following up on {workshop}. Reply with your preferred date and we'll hold a place for you. — Northstar Ceramics"
    - Booked: "Hi {firstName}, you're booked for {workshop}. We'll send the studio details before your session. — Northstar Ceramics"
  - Deterministic: output depends only on the stored record's status, name, workshop and received time. No randomness, clock or network.
- **CRM sync panel** (synthetic): a **Sync to CRM (simulated)** button, a status line and a log list (mono, newest first).
- **Buttons**: primary is clay fill with white text. Secondary is a surface fill with a 1px --control-border border. Danger (in the reset confirmation only) is #B3261E fill with white text. All are at least 44px tall.

## Responsive
- **Desktop at 1024px and wider:** max content width 1200px, centred, with 24px gutters and the two columns described above.
- **Tablet from 600 to 1023px:** the toolbar wraps to 2 rows and the list sits above the detail panel.
- **Mobile at 390px:** everything is a single column with 16px gutters.
  - Selecting an enquiry shows the detail view, with a "← Back to list" button at the top that takes focus.
  - Count chips wrap.
  - The demo bar text shortens to "DEMO · synthetic · not sent", and the Reset button stays visible.
- **320px:** the conflict table becomes stacked rows (Field, then Stored, then Submitted, each labelled) instead of two columns.
- **No horizontal overflow:** `min-width:0` on grid children, `overflow-wrap:anywhere` on IDs and emails, and inputs at `width:100%`. Test at 390 and 320.

## States
**List**
- *Empty (no records):* "No enquiries yet." plus an Add enquiry button.
- *Empty (filtered):* "No enquiries match your search or filter." plus a Clear filters button.
- *Populated:* the 6 seed rows (A1).

**Detail**
- *None selected (desktop):* "Select an enquiry to see details."
- *Selected:* all fields plus status, follow-up preview and the CRM panel.

**Form** (fields: Event ID, Name, Contact (email or phone), Workshop select, Source select, Message optional)
- *Event ID:* user-entered (the inbound channel's message ID), prefilled with the next free `demo-NNN` suggestion. Trimmed, case-sensitive, 1–64 characters from `A-Z a-z 0-9 - _ :`. Missing gives "Enter an event ID."; invalid gives "Event ID can use letters, numbers, - _ and : only (max 64)." It's never editable after save.
- *Required fields:* Event ID, Name, Contact, Workshop and Source are trimmed first, and an empty result counts as missing. Name and contact are always rendered as plain text (textContent), never HTML.
- *Contact validation:* email must match `^[^\s@]+@[^\s@]+\.[^\s@]+$`; phone must be 7–15 digits after removing spaces, dashes and a leading +. Neither gives "Enter a valid email or phone number.".
- *Source missing:* "Choose a source.".
- *Same payload:* compare Name, Contact, Workshop, Source and Message after trimming surrounding whitespace and collapsing internal whitespace runs. Comparison is otherwise exact. Received time is generated once when the event is first saved and is never compared. Status isn't compared either.
- Every field has a visible `<label for>`. Required fields are marked "(required)" as text, not just with an asterisk.
- *Field error:* on submit, the form validates every field. Each message appears under the field in --error, aria-invalid="true" is set, and aria-describedby links the message. Focus moves to the first invalid field. Example errors: "Enter a name.", "Enter an email or phone number.", "Choose a workshop." No record is added (A2).
- *Duplicate (same ID, same payload):* an info banner says "Already recorded: event {ID}. No new record added." The form then selects the existing row (A3).
- *Conflict (same ID, different payload):* a conflict banner (role="alert") says "Conflict: event {ID} already exists with different details. Nothing was changed." It lists the fields that differ in a two-column table (Stored / Submitted). There's no overwrite button (A3).
- *Success:* a banner (role="status") says "Enquiry {name} added as New." The new row is selected and the form closes.

**CRM sync (simulated, A6)**
This proves the local mock only, not a real provider's exactly-once guarantee. The panel says so in meta text.
- *opId:* `sync:<eventId>`, stable per event, created on the first Sync click and stored in the mock ledger.
- *Trigger:* attempt 1 of every operation always fails. A checkbox, "Simulate lost acknowledgement on next success" (off by default), makes the next successful effect apply in the ledger without returning an acknowledgement.
- *Effect count:* the panel always shows "Successful effects: {n}" in mono. It must never exceed 1.
- *Idle:* "Not synced."
- *Syncing:* the button is disabled and reads "Syncing…" with aria-busy="true".
- *Failed:* the status line in --error reads "Sync failed (simulated): CRM unavailable. Operation {opId}." A log entry is added, and a **Retry same operation** button appears. It stays actionable until success.
- *Acknowledgement lost:* the status line in --conflict reads "Outcome unknown: acknowledgement lost for {opId}. Retry to reconcile." The effect count shows 1.
- *Reconciled:* a retry, including one after a refresh, finds the existing effect and reads "Reconciled: {opId} was already applied. No new effect." The count stays 1.
- *Success:* the status line in --success reads "Synced. Operation {opId} completed once." The button changes to "Synced" with aria-disabled="true", stays focusable and keeps focus.
- *Log:* every attempt is listed with attempt number, UTC time, result and opId, newest first.

**Storage**
- One versioned snapshot holds records, the mock ledger and UI state under localStorage key `northstar-demo` as `{version:1, records, ledger, ui}`. It's written as a whole.
- *Write failed:* the UI change is rolled back to the previous durable state. A banner (role="alert", --error) reads "Couldn't save: browser storage is unavailable or full. Your last saved data is unchanged." It has a **Try again** button. No success message is shown.
- *Corrupt or unsupported snapshot on load:* nothing is overwritten. A full-width panel reads "Saved demo data can't be read (corrupt or unsupported version). It hasn't been changed." Its only action is **Reset demo data…**, which opens the normal reset confirmation. There's no automatic fallback.

**Reset (A7)**
- Clicking **Reset demo data** opens an inline confirmation panel under the demo bar. It reads "Reset will delete all changes and restore the 6 sample enquiries. This can't be undone." It has a **Cancel** button (focused by default) and a danger button labelled **Reset demo data**.
- *Cancel:* closes the panel and changes nothing. Records and operation history are preserved. Focus returns to the control that opened it.
- *Confirm:* restores exactly the six fixtures and clears the mock ledger (opIds, attempts, effect counts) and stored search, filters and selected row. If the write fails, the storage error shows instead.
- *Success:* a status banner reads "Demo data restored to 6 sample enquiries."

**Export:** this downloads the currently visible records only (after search and filters) as `northstar-enquiries.csv`. A status message says "Exported {n} enquiries."
- Header row (exact): `eventId,name,contact,workshop,source,receivedAt,status`. receivedAt is the stored UTC ISO string.
- Quoting: RFC 4180. A field containing a comma, double quote, CR or LF is wrapped in double quotes, with inner quotes doubled. Lines end in CRLF.
- Formula escaping: any cell that starts with `= + - @`, a tab, CR or LF, or with whitespace followed by `= + - @`, is prefixed with `'` before quoting.
- Test cells must include quotes, commas, line breaks and each formula prefix.

## Keyboard and focus
- **Skip link:** "Skip to enquiries" is the first element in the tab order, before the demo bar.
- **Tab order:** skip link, demo bar, header, counts, toolbar, list (one tab stop), detail.
- **Focus ring:** `outline: 3px solid var(--clay); outline-offset: 2px` on every interactive element. Never remove it.
- **Arrow keys:** in the listbox, Up and Down move the active row (roving tabindex), Home and End jump to first and last, and Enter or Space opens it in the detail panel.
- **Esc:** cancels the form and the reset confirmation, and returns focus to the button that opened them.
- **Focus after actions:** after add, focus goes to the result banner, which has tabindex="-1". After a retry or a confirmed reset, focus returns to the initiating control, and the result banner is announced with role="status" (or role="alert" for errors) without taking focus. A confirmed reset returns focus to the demo bar's **Reset demo data** button. After a retry, focus stays on the sync button, which becomes "Synced" and remains focusable with aria-disabled="true" (not the disabled attribute). After a cancelled reset or a closed form, focus returns to the initiating control. On validation failure, focus goes to the first invalid field.

## Seed data (synthetic, A1)
Fixture times are stored as UTC ISO 8601 and displayed as `DD MMM YYYY, HH:mm UTC` (24-hour, mono), so the timezone is always visible. Fixed fixtures:
| Event ID | Name | Contact | Workshop | Source | receivedAt | Status |
|---|---|---|---|---|---|---|
| demo-001 | Test Person Alpha | alpha@example.invalid | Wheel Basics | Email | 2026-10-26T03:45:00Z | New |
| demo-002 | Test Person Bravo | bravo@example.invalid | Glaze Lab | Phone | 2026-10-26T09:10:00Z | New |
| demo-003 | Test Person Charlie | charlie@example.invalid | Handbuilding | Instagram | 2026-10-27T05:35:00Z | Contacted |
| demo-004 | Test Person Delta | delta@example.invalid | Wheel Basics | Walk-in | 2026-10-27T12:00:00Z | Contacted |
| demo-005 | Test Person Echo | echo@example.invalid | Glaze Lab | Instagram | 2026-10-28T04:50:00Z | Booked |
| demo-006 | Test Person Foxtrot | foxtrot@example.invalid | Handbuilding | Email | 2026-10-28T11:15:00Z | Booked |
List order: newest received first. New records get receivedAt = the current time in UTC, set once.

## Filtering and persistence (A4)
- Count chips show status totals over all records. "Showing {visible} of {total}" is shown separately.
- Search is case-insensitive and trimmed, and matches name, contact, workshop and event ID.
- Search, source filter and status chip intersect (AND). One status chip is active at a time, and pressing it again clears it.
- Survives refresh: records, the mock ledger, search, source filter, status chip and selected row, all inside the one snapshot (see Storage).

## Trace
- A1: seed data table, time format and list row.
- A2: form fields, labels and field errors.
- A3: duplicate and conflict states.
- A4: Filtering and persistence, forward-only status control, Storage states.
- A5: follow-up preview label, exact templates, local-only copy, no send action.
- A6: CRM sync opId, failed first attempt, lost acknowledgement, reconcile, effect count of 1, log.
- A7: CSV header, visible-only export, quoting and escaping; Reset cancel and confirm.
- A8: tokens incl. control borders, responsive rules incl. 320px, listbox keyboard and focus.
- A9: implementer delivers DELIVERY.md, with evidence split into automated tests, parent browser checks and Grok review. Unperformed browser checks are never marked passed. The implementer delivers alongside this spec. Visual deviations are flagged against this version.

## Acceptance (visual)
- Matches these tokens.
- The demo bar is visible at every width.
- No horizontal scroll at 390 or 320.
- Form control borders at least 3:1 against their background.
- Every state above can be reached.
- Contrast is at least 4.5:1 for text.
- Focus is visible on every control.
