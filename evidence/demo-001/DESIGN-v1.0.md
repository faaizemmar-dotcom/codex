# DESIGN.md: Northstar Ceramics Enquiry Desk (DEMO-001)
Version: DEMO-001-DESIGN v1.0 · Owner: figma bro (creative-director) · Skill: faai-grok-design-direction v1.0.0

## Premise
A calm workbench made of glazed clay: warm unglazed-clay paper, kiln-red for actions and a single ledger column, so staff can see at a glance who still needs a reply.

## Layout hierarchy
1. **Demo bar** (sticky, top, full width): "DEMO · synthetic data only · nothing is sent". Then a **Reset demo data** button on the right.
2. **Header**: "Northstar Ceramics · Enquiry Desk" (h1), plus **Export CSV** (secondary).
3. **Status counts row**: three count chips (New, Contacted and Booked). Each one is a button that filters the list. aria-pressed shows when it's active.
4. **Toolbar**: a search input (label "Search enquiries") and a source select (label "Source": All, Email, Instagram, Phone, Walk-in). Then **Add enquiry** (primary).
5. **Main**, two columns on desktop:
   - Left (40%): the **List**.
   - Right (60%): the **Detail** panel, which holds the selected enquiry, status controls, the follow-up preview and the CRM sync panel.
6. **Add enquiry form**: a panel that replaces the Detail column while it's open, with Cancel to go back. No modal, so focus stays simple.

## Tokens
Colour (contrast ratios are design estimates against the surface they sit on; the implementer must verify each one reaches at least 4.5:1 and flag any that miss):
| Token | Hex | Use | Contrast |
|---|---|---|---|
| --bg | #F6F1EA | page | — |
| --surface | #FFFFFF | cards, panels | — |
| --ink | #2B211C | body text | 14.9:1 on bg |
| --muted | #6B5D53 | meta text | 5.6:1 on bg |
| --line | #D9CFC4 | borders (decorative) | — |
| --clay | #A4432A | primary button bg, focus, links | 5.9:1 on bg; white on clay 6.4:1 |
| --demo-bg | #2B211C / --demo-fg #F6F1EA | demo bar | 14.9:1 |
| --new | #1F4E79 | New badge text on #E6EEF6 | 7.6:1 |
| --contacted | #7A4B00 | Contacted badge text on #FBF0DC | 6.5:1 |
| --booked | #2F6B3A | Booked badge text on #E5F2E7 | 5.9:1 |
| --error | #B3261E | error text/border on surface | 6.5:1 |
| --conflict | #7A4B00 on #FBF0DC | conflict banner | 6.5:1 |
| --success | #2F6B3A on #E5F2E7 | success banner | 5.9:1 |

Status never relies on colour alone, because every badge also shows its word.
Spacing (4px scale): --s1 4, --s2 8, --s3 12, --s4 16, --s5 24, --s6 32, --s7 48.
Radius: --r-sm 4 (inputs, badges), --r-md 8 (cards, panels), --r-pill 999 (count chips). Shadow: none. Panels use a 1px solid --line border.

## Typography (system fonts only)
- Font: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. Numbers and IDs use `ui-monospace, "SF Mono", Consolas, monospace`.
- Scale: h1 24/32 600 · h2 18/26 600 · body 15/22 400 · meta 13/18 400 (muted) · badge 12/16 600 uppercase, letter-spacing .04em.
- Event IDs, times and counts use the monospace font with `font-variant-numeric: tabular-nums`.

## Components
- **List row**: name (body, 600), then workshop · source on one line (meta), then the received time (mono meta) and the status badge on the right. The whole row is a `<button>` with aria-current="true" when it's selected. The selected row gets a 3px --clay left border.
- **Status control**: a segmented group of 3 radio buttons (New, Contacted, Booked) inside a `<fieldset>` whose legend reads "Status". Changing it saves at once and updates the counts.
- **Follow-up preview**: a read-only `<pre>`-style box with this fixed label above it: **"Template preview — not AI-generated; not sent"**. It has no send button. The only action is **Copy text**.
- **CRM sync panel** (synthetic): a **Sync to CRM (simulated)** button, a status line and a log list (mono, newest first).
- **Buttons**: primary is clay fill with white text. Secondary is a surface fill with a 1px ink border. Danger (in the reset confirmation only) is #B3261E fill with white text. All are at least 44px tall.

## Responsive
- **Desktop at 1024px and wider:** max content width 1200px, centred, with 24px gutters and the two columns described above.
- **Tablet from 600 to 1023px:** the toolbar wraps to 2 rows and the list sits above the detail panel.
- **Mobile at 390px:** everything is a single column with 16px gutters.
  - Selecting an enquiry shows the detail view, with a "← Back to list" button at the top that takes focus.
  - Count chips wrap.
  - The demo bar text shortens to "DEMO · synthetic · not sent", and the Reset button stays visible.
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
- Every field has a visible `<label for>`. Required fields are marked "(required)" as text, not just with an asterisk.
- *Field error:* on submit, the message appears under the field in --error, aria-invalid="true" is set, and aria-describedby links the message. Focus moves to the first invalid field. Example errors: "Enter a name.", "Enter an email or phone number.", "Choose a workshop." No record is added (A2).
- *Duplicate (same ID, same payload):* an info banner says "Already recorded: event {ID}. No new record added." The form then selects the existing row (A3).
- *Conflict (same ID, different payload):* a conflict banner (role="alert") says "Conflict: event {ID} already exists with different details. Nothing was changed." It lists the fields that differ in a two-column table (Stored / Submitted). There's no overwrite button (A3).
- *Success:* a banner (role="status") says "Enquiry {name} added as New." The new row is selected and the form closes.

**CRM sync (simulated, A6)**
- *Idle:* "Not synced."
- *Syncing:* the button is disabled and reads "Syncing…" with aria-busy="true".
- *Failed:* the status line in --error reads "Sync failed (simulated): CRM unavailable. Operation {opId}." A log entry is added, and a **Retry same operation** button appears.
- *Retry success:* the status line in --success reads "Synced. Operation {opId} completed once." The log shows the attempts, and the button changes to a disabled "Synced".
- Retrying a completed operation adds no new success entry. It only adds a log line saying "Already completed."

**Reset (A7)**
- Clicking **Reset demo data** opens an inline confirmation panel under the demo bar. It reads "Reset will delete all changes and restore the 6 sample enquiries. This can't be undone." It has a **Cancel** button (focused by default) and a danger button labelled **Reset demo data**.
- *Success:* a status banner reads "Demo data restored to 6 sample enquiries."

**Export:** this downloads the visible rows. A status message says "Exported {n} enquiries." Any cell starting with `= + - @` (or a tab or CR) is prefixed with `'`.

## Keyboard and focus
- **Tab order:** demo bar, then header, counts, toolbar, list, detail.
- **Skip link:** "Skip to enquiries" is the first focusable element.
- **Focus ring:** `outline: 3px solid var(--clay); outline-offset: 2px` on every interactive element. Never remove it.
- **Arrow keys:** Up and Down move through list rows, and Enter opens one.
- **Esc:** cancels the form and the reset confirmation, and returns focus to the button that opened them.
- **Focus after actions:** after add, retry or reset, focus goes to the result banner, which has tabindex="-1".

## Seed data (synthetic, A1)
There are six records. Names are clearly fake, for example "Test Person Alpha" through "Test Person Foxtrot". Contacts use `@example.test` addresses or `+00 0000 0001`-style numbers. Workshops are Wheel Basics, Glaze Lab and Handbuilding. Sources mix all four. Statuses are 3 New, 2 Contacted and 1 Booked.

## Trace
- A1: seed data and list row.
- A2: form fields, labels and field errors.
- A3: duplicate and conflict states.
- A4: counts, search and source filter, status control, persistence in localStorage.
- A5: follow-up preview label, with no send action.
- A6: CRM sync states and log.
- A7: Export and Reset confirmation.
- A8: tokens, responsive rules, and keyboard and focus.
- A9: implementer delivers alongside this spec. Visual deviations are flagged against this version.

## Acceptance (visual)
- Matches these tokens.
- The demo bar is visible at every width.
- No horizontal scroll at 390 or 320.
- Every state above can be reached.
- Contrast is at least 4.5:1 for text.
- Focus is visible on every control.
