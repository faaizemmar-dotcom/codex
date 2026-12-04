# Profit OS — full UI design (visionOS style)

Status: **draft for Faaiz's approval, 3 December 2026.** Replaces the warm palette in `2026-12-03-profit-os-visionos-theme.md`; that file's performance budget and accessibility fallbacks still apply and are restated here. Nothing is built from this until he approves it.

"Faaiz said" marks his words. "My call" marks the writer's choice, which he can overturn. Statements about Apple's platform are the writer's understanding; Apple's guideline pages were not available in the session and should be checked before sign-off. Profit OS is a web app, so it borrows visionOS's visual language and structure, not Apple's assets.

## 1. Intent

Faaiz said: "we need a proper new premium design"; then "use apple vision os design and plan the full ui"; asked which glass, he chose Apple's own neutral glass over the warm brown; asked where the accountant lives, he chose "B on all screens with vision os styling": the accountant is always there, on every screen, at every size.

Why: the owner "will only send" things and get a prepared answer back. The interface should make sending possible from wherever they are, and make the result feel exact and trustworthy.

## 2. Goals, non-goals, anti-goals

**Goals**
- Every screen of version one is designed, with its empty, loading and error states.
- One structure everywhere: a glass window for content, the accountant's talk bar floating beneath it, a floating tab bar.
- The state of the books is visible without reading: glass means prepared, solid means in the books.
- Every figure can be opened to the entries and the paper behind it.

**Non-goals**
- Native apps, a headset version, a second theme, an in-app light/dark switch.
- Decorative 3D, animated backdrops, parallax.

**Anti-goals**
- Glass that makes a number harder to read.
- A look that stutters on a mid-range Android phone.
- Using Apple's icons or font files (licensed for Apple platforms only), or copying an Apple app's screens.
- Meaning carried by colour or translucency alone.

## 3. Constraints

- Web app, phone first (320px and up), same functions at every width.
- English. Amounts in tabular figures with Indian grouping (₹1,20,000).
- The product rules in the main design: nothing counts until approved; prepared entries never appear in totals; the open business is always visible; the accountant is labelled AI.
- Faaiz's studio rule that Grok owns final visual decisions: this document is the structure and tokens; Grok may refine the finish.

## 4. Approaches considered

**The glass**

| | Approach | Trade-off |
|---|---|---|
| 1 | Warm brown glass (the first mock-up), tightened to visionOS rules | Distinctive; further from Apple |
| 2 | Apple's neutral frosted glass, white text | Closest to Vision Pro; less distinctive |
| 3 | Both as themes | Twice the design and testing |

**Chosen: 2. Faaiz decided.**

**Where the accountant lives**

| | Approach | Trade-off |
|---|---|---|
| A | The accountant is one tab | Simplest; sending from another screen means switching tabs |
| B | A talk bar floats on every screen; replies rise as a window over what you were looking at | Always in reach; the reply window must work over every screen |
| C | Conversation and views side by side | Good on wide screens; collapses to A on a phone |

**Chosen: B on all screens. Faaiz decided.**

## 5. The visual system

### 5.1 The room, the glass, the solid

- **Room** (my call): a still, soft, out-of-focus neutral space in cool greys, drawn with gradients, lighter or darker with the phone's setting. It exists so the glass has something to be glass over.
- **Glass**: translucent neutral grey with background blur and a thin light edge on top. Used for windows, ornaments and prepared entries.
- **Plate**: a darker recess inside glass. Used for rows, entry lines and fields.
- **Solid**: fully opaque, in the opposite tone to the room: white with dark ink in the dark room, near-black `#111418` with white text in the light room. Used for approved entries, the one main button, and the selected chip. Inverting it in the light room keeps prepared and approved far apart; white solid on milky white glass looked too alike in the first light mock-up.
- **Three layers only**: room, window, ornament. A reply window is a second window, in front; the first recedes (dims and shrinks slightly).

### 5.2 Tokens

| Token | Dark room | Light room |
|---|---|---|
| `room` | `#0E1116` to `#2A313B`, soft light areas up to `#5B6677` | `#F3F5F8` to `#C9D1DB` |
| `glass` | `rgba(118,124,134,.30)`, blur 36px, saturation 140% | `rgba(255,255,255,.52)`, same blur |
| `glass-edge` | white 28% top, 7% elsewhere | white 90% top, black 6% elsewhere |
| `plate` | `rgba(0,0,0,.26)` | `rgba(255,255,255,.62)` |
| `ink` / `ink-2` | `#FFFFFF` / white 80% | `#111418` / ink 70% |
| `solid` / `solid-ink` | `#FFFFFF` / `#111418` | `#111418` / `#FFFFFF` |
| `main-button` | `solid` | `#111418` with white text |
| `focus` | `#9AD8FF` | `#0B4F99` |
| `problem`, `good`, `attention` (text on solid only) | `#B3261E`, `#0B6B4A`, `#7A4F00` | `#FF8A80`, `#7EE8C0`, `#FFD166` (on the dark solid) |

Status on glass is a small solid pill containing the word and a mark; coloured text is never set directly on glass. Contrast is to be computed from final values for every pair before sign-off; the targets are 4.5:1 for text under 18px and 3:1 above.

### 5.3 Type, shape, icons

- **Type** (my call): the device's system font, which is San Francisco on Apple devices and falls back to Inter elsewhere. No weight lighter than medium on glass. Scale: hero figure 48/600, title 26/600, body 17/500, secondary 15/500, label 13/600. Everything scales with the phone's text-size setting; an entry line wraps the amount to its own line and never truncates it.
- **Shape**: window radius 36, tile 24, plate 18, ornaments and buttons fully rounded. Touch targets 48px, 8px apart.
- **Icons**: one open-licence rounded line set, stroke matched to adjacent text.

### 5.4 Motion

- A reply window rises from the talk bar (300ms); the window behind dims to 60% and scales to 0.96.
- On approval, each entry turns from glass to solid, top to bottom, 60ms apart. This is the one signature animation.
- Desktop: a soft highlight follows the pointer over glass controls.
- Reduced motion: all three become cross-fades.

## 6. The shell (same on every screen)

```
 ░░░░░░░░░░░░░░ room ░░░░░░░░░░░░░░
  ( Quarry ▾ )                (AI)(F)     top ornament
 ╭────────────────────────────────╮
 │  window: the current view      │
 │                                │
 ╰────────────────────────────────╯
   ╭ 📷  Hold to talk · Tap to type 🎤 ╮   talk bar (accountant)
   ╰──────────────────────────╯
 ╭ Today  Owed  I owe  Profit  More ╮      tab bar
 ╰──────────────────────────────────╯
```

- **Top ornament**: the business pill (always shows which books are open; opens the switcher) and the profile button.
- **Talk bar. Faaiz decided: "hold to talk / tap text".** One bar, labelled "Hold to talk · Tap to type". Press and hold anywhere on it (or on the mic) to record; release to send, slide away to cancel. A single tap turns the bar into a text field with the keyboard up and a send button in place of the mic; leaving it empty turns it back. The camera button at its left attaches a photo or file. Present on every screen, including More and its sub-screens. Hidden only during sign-in and consent. My call: a hold counts after about a third of a second, so a tap is never mistaken for one; keyboard users get the text field on Enter and recording on a held Space.
- **Tab bar**: Today, Owed, I owe, Profit, More. The tab bar never moves or hides.
- **Wide screens (900px and up)**: the window is centred at up to 760px; the tab bar becomes a vertical pill floating at the window's left edge; the talk bar stays under the window; the top ornament stays above it. Same parts, same behaviour.

## 7. The accountant's reply window

It rises over any screen when the owner sends or asks. Swipe down or tap the dimmed area to put it away; nothing is lost, and a dot on the talk bar shows a reply is waiting. One at a time.

| State | What it shows |
|---|---|
| Listening | A live level meter and the words "Listening… release to send"; slide away to cancel |
| Sent | What was sent: transcript, thumbnails of papers, the business it went to |
| Working | Each paper with its own progress line ("Reading bill 2 of 3"), never a bare spinner |
| Summary | Prepared entries on glass, each line with party, quantity × rate, amount, and paid/due; totals ruled off below; the approval ornament under the window: "All correct" (solid, main button) and "Change" |
| Not sure | The unsure item set apart with its reason in plain words and one question, with the paper beside it; it is not covered by "All correct" |
| Change | The owner says or types the correction; the changed line is re-shown with what changed marked; then "Only this one" / "Remember for similar" |
| Approved | Entries turn solid; a line confirms "3 entries are in Quarry's books"; "Undo" is not offered (corrections are made as a new entry), "View" opens them |
| Answer | For a question: the figure, its period stated, the rows behind it, and "Open entries" |
| Reminder | A drafted message with "Copy"; the app sends nothing itself |
| Which business? | Shown when sending from All businesses and it is unclear: one chip per business |
| Couldn't do it | What went wrong and what to do, in the accountant's voice; what was sent is kept |

**History**: the full conversation is under More → Conversation, and by pulling the reply window up to full height.

## 8. Screens

Each is a window in the shell. "Opens" means it pushes within the same window with a back button at the window's top left.

| # | Screen | What it holds | Empty state |
|---|---|---|---|
| 1 | **Sign in** | Phone number, then a 6-digit code; resend after 60s | — |
| 2 | **First run** | Plain-words consent with one checkbox and "Continue" | — |
| 3 | **Setup** | The reply window at full height running the setup conversation, with a progress line of the seven topics; "Skip for now" always available | — |
| 4 | **Today** | Hero: sales today. Tiles: money in, money out, waiting for you (prepared or unsure, with count), cash profit beside book profit. Below: today's entries, newest first | "Nothing sent today. Hold the button below and tell me what happened." |
| 5 | **Owed** (who owes me) | Hero: total. Rows: party, amount, age of oldest bill, "Overdue" pill. "Draft a reminder" on a row | "Nobody owes you anything." |
| 6 | **I owe** | Same shape for suppliers and staff | "You don't owe anyone." |
| 7 | **Party** (opens from 5, 6) | Balance, statement by date with opening line, each row an entry; "Draft a reminder" | — |
| 8 | **Profit** | Period chips (Today, This month, This year, Custom). Cash profit and book profit side by side with the lines that explain the gap; sales, purchases, top expenses | "Not enough yet. I'll show profit once there are entries in this period." |
| 9 | **More** | List: Conversation, Staff, Papers, Businesses, Export, What the accountant knows, Settings | — |
| 10 | **Staff** | Rows: worker, days present this month, advances, salary due | "Tell me who works for you and how they're paid." |
| 11 | **Worker** (opens from 10) | Month grid of attendance, advances list, salary due worked out line by line | — |
| 12 | **Papers** | Grid of everything sent, newest first, each marked with what was made from it; filter by kind | "Bills and statements you send will be kept here." |
| 13 | **Paper** (opens from 12) | The paper, zoomable, beside the entries made from it | — |
| 14 | **Entry** (opens from any figure or row) | The entry's lines, who approved it and when, its paper, and "This is wrong", which starts a correction with the accountant | — |
| 15 | **Business switcher** (from the top ornament) | All businesses, each business, "Add a business". Switching re-checks access before anything loads | — |
| 16 | **Export** | Business, period, "Prepare spreadsheet"; a prepared file with "Download" | — |
| 17 | **What the accountant knows** | Profile answers, items and rates, learned rules; each editable or deletable | "I'll note how your business works as we go." |
| 18 | **Settings** | Name and phone, reply read-aloud on/off, download all my data, delete my account, sign out | — |

**All businesses** is a state of screens 4–6, 8 and 12 with the business pill reading "All businesses"; amounts are totalled and each row carries a small business label.

**States every screen has**
- **Loading**: plate-shaped placeholders in the positions the content will take; no spinner on an empty window.
- **Prepared but not approved**: shown on glass with a "Prepared" pill, never added into a total; totals say "excludes 2 prepared".
- **Error**: a plate at the top of the window saying what failed and "Try again"; the rest of the screen stays usable.
- **Offline**: the top ornament shows "Offline"; the talk bar keeps what is typed or recorded and sends when back.
- **Zero versus unknown**: ₹0 is shown as ₹0; a figure that cannot be worked out shows a dash and the reason.

## 9. Accessibility and performance (carried over)

- Reduced transparency: glass becomes opaque dark (or light) grey; prepared entries get a dashed outline in place of translucency.
- Increased contrast: plates opaque, glass edges 1px at 60%, secondary text at 90%.
- Keyboard: every control reachable, a 2px focus ring; focus moves into the reply window when it opens and Escape puts it away. It is not a trap: the talk bar and tab bar stay reachable.
- Screen readers: the reply window announces as a dialog; amounts are read as amounts ("twelve thousand rupees").
- Blur budget: at most three blurred surfaces at once: the front window, the talk bar and the tab bar. When the reply window is open it is the front window and the receded one becomes a flat tint. The top ornament's chips and the approval bar are flat translucent tints with the light edge, not blurred. Rows are never individually blurred. A still room. Automatic opaque version where blur is unsupported or the device is weak, and that version must look finished.

## 10. Left to the builder

Exact spacing values, the icon set chosen, component file structure, skeleton timings, the sheet's drag physics, the attendance grid's cell design, and how the room gradient is tuned, within the tokens and rules above.

## 11. Calls made by the writer, for Faaiz to check

1. A drawn neutral room behind the glass, following the phone's light/dark setting.
2. System font with Inter as fallback, replacing Outfit from the warm mock-up.
3. The main button and approved entries are solid white (dark room) or solid near-black (light room); no accent colour anywhere.
4. Tabs: Today, Owed, I owe, Profit, More. Conversation history lives under More and by pulling the reply window up.
5. No "Undo" after approval; a mistake is fixed by telling the accountant, which makes a correcting entry.
6. On wide screens the reply window still rises over the main window, as on a phone.

## 12. Settled after the builder's read (all my calls)

A reviewer read this as a builder would and asked ten questions. None needed a product decision from Faaiz; each is settled here and can be overturned.

1. **The reply window and the rest of the shell.** The reply window sits between the top ornament and the talk bar. The approval bar ("All correct" / "Change") is attached to the reply window's bottom edge, inside it. The talk bar stays below and usable, since Change, Not sure and Setup need it. The tab bar stays visible and usable; tapping a tab puts the reply away (kept waiting) and goes there.
2. **A summary waits until approved.** Putting a reply away never loses it. The dot on the talk bar reopens the most recent waiting summary. Today's "Waiting for you" tile opens screen 19. Sending something new makes a new summary; older ones stay waiting. Approval is always per summary; a prepared entry opened on its own shows "Open its summary to approve".
3. **Conversation** is screen 20: everything sent and every reply, oldest at top, in one scrolling window. Waiting summaries in it can still be approved or changed; approved ones are solid.
4. **Opening entries.** From inside the reply window, "View", "Open entries" or a line puts the reply away and opens the entry in the window behind. A figure that covers many entries opens screen 21, a list of those entries with the period and total restated at the top; each row opens Entry.
5. **Not sure.** It appears under the summary in the same reply window. The owner answers with chips when the choices are known (an amount read two ways, two possible parties) or through the talk bar. Once answered it becomes a prepared line: it joins the summary if that is still waiting, otherwise it gets its own "Correct" button.
6. **Solid in lists.** Solid is for summary cards, key figure tiles and the moment of approval. In long lists (Today's entries, a party's statement) approved rows are plates, because everything in a list is in the books unless marked; a prepared row is a glass tile with a dashed outline and the "Prepared" pill.
7. **First use.** Sign in → consent → "Name your first business" (one field) → Setup, in the reply window at full height with the shell visible. "Skip for now" lands on Today with a "Finish setting up" plate at the top; setup resumes from that plate or from What the accountant knows. "Add a business" asks the name and runs Setup again. Sign-in errors: number not valid, wrong code (tries left shown), code expired, tries used up (wait shown), no connection.
8. **All businesses.** Staff and Papers show everything with business labels. A party always belongs to one business. Export and What the accountant knows ask which business first. "AI" in the top ornament is a label; tapping it shows one line: "Your accountant is an AI. Nothing enters your books until you approve it." The profile button opens Settings.
9. **Talk bar mechanics.** While typing, the bar rides above the phone keyboard and the tab bar is covered by it; this is the one time the tab bar is not visible. For anyone who cannot press and hold, and for desktop pointers, a single press of the mic starts recording and a second sends.
10. **Phone versus wide.** "Beside" means stacked on a phone: the paper above its entries; cash and book profit as two tiles side by side down to 340px and stacked below that. On wide screens the reply window is the same width as the main window and centred over it; a close button and Escape replace swipe-down, and an expand button replaces pull-up.

Added to the screen list in section 8:

| # | Screen | What it holds | Empty state |
|---|---|---|---|
| 19 | **Waiting for you** | Summaries not yet approved and items the accountant is not sure of, oldest first, each opening its reply | "Nothing is waiting. Everything you sent is in the books." |
| 20 | **Conversation** | Everything sent and every reply, in order | "Hold the bar below and tell me what happened today." |
| 21 | **Entries behind a figure** | The figure, its period, and the entries that add up to it | — |
