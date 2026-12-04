# Profit OS — visionOS-style theme plan

> **Superseded for colour, type and backdrop** by `2026-12-03-profit-os-app-look-design.md` (thread image, black, green and gold), which is awaiting Faaiz's approval. The signature, layout, accessibility and blur budget below still hold.

Status: **proposal, 3 December 2026, revised the same day to the warm direction in section 0.** Faaiz asked for "a proper new premium design" and then for a visionOS theme. Under the studio rules Grok owns the final look, so this is the direction and the token system for Grok to take to finished screens and for Faaiz to approve. Nothing is built from it yet.

**Limits of this plan.** The Apple design skill's reference pages were not available in this session, so nothing here is quoted from Apple's guidelines; platform statements are the writer's judgment and should be checked against the current guidelines before sign-off. Profit OS is a web app, so Apple's principles and foundations apply (accessibility, colour, type, layout, writing), not its native platform conventions. Contrast figures below are computed from the hex values, at the worst case stated.

## 0. Update, 3 Dec: warm direction chosen from Faaiz's reference

Faaiz shared a reference (a smart-home app: brown glass panels over a warm, out-of-focus room lit by an orange lamp, white pill chips, white cards mixed with glass cards, a floating tab pill) and said "something like this". The reference is someone else's design, so its qualities are taken and nothing is copied.

A working mock-up in that direction is at `docs/design/profit-os-look.html` (three screens: send and approve, today across businesses, who owes me). **It supersedes the navy and teal palette in section 3 below.** Sections 2 and 4–10 still hold, and the reference fits the signature well: its mix of glass cards and white cards is exactly "glass = prepared, solid = in the books".

What changed:

| Token | Warm value | Role |
|---|---|---|
| Room | `#170D08` to `#8A4B22`, with one lamp glow `#F08A3C` | Backdrop |
| Glass | `rgba(52,28,15,.44)` with blur | Windows, ornaments |
| Tile | white at 10% | Prepared entries, unselected chips |
| Plate | `rgba(20,10,5,.38)` | Rows, entry lines, bars |
| Solid | `#FFF8F2`, ink `#2A1A12` (15.9:1) | Approved entries, selected chip, the main button |
| Accent | `#FF8A4C` with dark ink (7.2:1) | The talk button only. White text on orange is 3.4:1 and is not used |
| Good / problem on solid | `#0B6B4A` (6.2:1) / `#B3261E` (6.2:1) | Status words, always with a word and a mark |

- Status colours appear as text only on solid surfaces; on glass, status is a solid pill. This avoids weak red-on-brown.
- Type: Outfit for headings and figures, Inter for small text (both open fonts), replacing the system-font proposal.
- The backdrop is drawn with gradients, not a photograph, so it costs nothing to load.

## 1. What "visionOS" means for a phone web app

The visionOS look is four things: translucent glass windows floating in a space, controls on detached floating bars ("ornaments") instead of inside the content, depth and light doing the work colour usually does, and heavier-weight white type that stays legible on glass.

A headset has the user's room behind the glass. A phone has nothing, so the theme supplies its own quiet space: a slow, soft, dark backdrop that the glass sits in.

**The job of every screen:** let the owner see what the accountant prepared and trust the numbers. Glass is the frame; the numbers never sit on anything that hurts reading them.

## 2. The signature: it becomes solid when it is in the books

This is the one idea that belongs to Profit OS and not to any glass app.

- **Prepared, not yet approved** → the entry sits on translucent glass. You can see through it. It is not in the books.
- **Approved** → the same entry sits on a solid, opaque plate with a ruled-off total.

The product's hardest rule (nothing counts until the owner approves) becomes something the owner can see without reading a label. The label and an icon are still there, so the meaning never rests on appearance alone.

The second visionOS idea used with purpose: the approval action lives on an **ornament**, a floating bar attached just below the accountant's summary window, holding "All correct" and "Change". It is the only prominent button on the screen.

## 3. Colour

One environment, two times of day. The app follows the phone's light or dark setting; there is no switch inside the app.

### Dusk (dark, the default look)

| Token | Value | Role |
|---|---|---|
| `env-deep` | `#0A1018` | Backdrop, darkest |
| `env-mid` | `#13283A` | Backdrop, navy |
| `env-glow` | `#1F4A52` | Backdrop, the lightest it ever gets (deep teal) |
| `glass` | white at 10%, blur 40px, saturation 160% | Windows, ornaments, prepared entries |
| `plate` | black at 30% over glass | Figures, lists, approved entries, text fields |
| `solid` | `#16202C` | Replaces glass when transparency is reduced |
| `ink` | `#FFFFFF` | Primary text and figures |
| `ink-2` | white at 72% | Secondary text |
| `action` | `#FFFFFF` fill, `#0A1018` text | The one prominent button ("All correct") |
| `link` | `#9AD8FF` | Links, selection, focus ring |
| `problem` | `#FF8A80` | Errors, overdue. Always with a word and an icon |
| `attention` | `#FFD166` | "Not sure", due soon |
| `good` | `#7EE8C0` | Received, settled. Always with a word and an arrow |

Contrast, worst case (glass over the lightest backdrop colour):

| Text | On glass | On plate | On solid |
|---|---|---|---|
| `ink` | 7.3:1 | 11.0:1 | 16.4:1 |
| `ink-2` | 4.7:1 | 6.6:1 | 9.1:1 |
| `link` | 4.8:1 | 7.1:1 | 10.7:1 |
| `attention` | 5.1:1 | 7.6:1 | 11.4:1 |
| `good` | 4.9:1 | 7.4:1 | 11.1:1 |
| `problem` | 3.2:1 | 4.8:1 | 7.2:1 |
| `action` text on its fill | 19.1:1 | | |

Rule that follows from the table: **`problem` text is only ever placed on a plate or solid**, never directly on glass (3.2:1 fails for body text).

### Daylight (light)

| Token | Value |
|---|---|
| `env` | `#E9EEF3` to `#B9CAD8` |
| `glass` | white at 60%, same blur |
| `plate` | white at 85% |
| `ink` | `#0B1220` (15.4:1 on glass, 17.4:1 on plate) |
| `ink-2` | ink at 68% (6.0:1 / 6.3:1) |
| `action` | `#0B1220` fill, white text |
| `link` | `#0B4F99` (6.7:1 / 7.5:1) |
| `problem` | `#B42318` (5.4:1 / 6.1:1) |
| `attention` | `#7A4F00` (5.9:1 / 6.6:1) |
| `good` | `#0B6B4A` (5.4:1 / 6.1:1) |

One colour means one thing in both. There is no brand colour on buttons or bars; the brand is the glass, the space and the solid plate.

## 4. Type

- **Face:** the system font (`-apple-system, "SF Pro Text", system-ui, Inter, Roboto, sans-serif`). On Apple devices this is San Francisco, used the way it is licensed to be; elsewhere it falls back cleanly. No font files from Apple are bundled.
- **Weight:** nothing lighter than medium (500) on glass. Thin type on a translucent surface is the fastest way to make this look cheap and read badly.
- **Figures:** tabular numerals everywhere, Indian grouping (₹1,20,000), semibold.

| Style | Size / weight | Use |
|---|---|---|
| Hero figure | 34 / 700 | The one number a screen is about |
| Title | 22 / 600 | Window titles, business name |
| Body | 17 / 500 | Messages, entry lines |
| Secondary | 15 / 500 | Party, date, notes |
| Caption | 13 / 600 | Labels, status words. Smallest size used |

All sizes scale with the phone's text-size setting. At the largest setting an entry line wraps to two lines (description above, amount below, right-aligned) and never truncates the amount.

## 5. Shape, depth and light

- **Radius:** window 32, plate 20, buttons and ornaments fully rounded.
- **Edge light:** each glass surface has a 1px inner highlight, white at 22% on the top edge fading to 6% at the bottom. This is what makes it read as glass and not grey.
- **Shadow:** windows `0 24px 60px` black at 45%; ornaments `0 8px 24px` black at 35%. Plates have none; they are recessed, not raised.
- **Three layers only:** backdrop, window, ornament. Nothing stacks deeper.
- **Touch targets:** 48px minimum, 8px apart. The spatial look wants generous controls, and so does a thumb.
- **Icons:** an open-licence rounded icon set at the weight of the adjacent text. Apple's symbols are not used; their licence limits them to Apple platforms.

## 6. Layout

Phone:

```
 ░░░░░░░░░░░░ backdrop ░░░░░░░░░░░░
 ╭──────────────────────────────╮
 │ ( Quarry ▾ )            ● AI │   glass window, 12px from screen edge
 │                              │
 │   🎤 "Ravi took two loads…"   │
 │                              │
 │ ╭ Accountant ──────────────╮ │
 │ │ Ravi  2 loads × ₹6,000   │ │   prepared = glass
 │ │              ₹12,000     │ │
 │ │ ₹5,000 UPI · ₹7,000 due  │ │
 │ │ Suresh paid      ₹3,000  │ │
 │ ╰──────────────────────────╯ │
 │   ╭ ✓ All correct │ Change ╮ │   ornament under the summary
 │   ╰────────────────────────╯ │
 ╰──────────────────────────────╯
   ╭ 📷   🎤 Hold to talk   ⌨ ╮       composer ornament
   ╰────────────────────────╯
 ╭ Today  Owed  I owe  Profit  More ╮  floating tab pill
 ╰──────────────────────────────────╯
```

Desktop and tablet: the window is centred at 720px; the tab pill becomes a vertical pill floating outside the window's left edge, as on visionOS; the composer stays an ornament below. The same functions exist at every width.

Six sections do not fit a phone tab bar well. Proposal: four tabs plus "More" holding Staff and Papers. This is a change to the design's tab list and needs Faaiz's yes.

## 7. Motion

One moment: when the accountant's summary arrives, its window settles into place (scale 0.96 to 1, blur clearing, 320ms). When the owner approves, each entry's glass turns solid in sequence, top to bottom, 60ms apart. That second animation is the signature in motion and the only decorative movement in the app.

On desktop, a soft highlight follows the pointer across glass controls. With reduced motion on, both become a plain cross-fade.

## 8. Accessibility and the quality floor

- **Reduced transparency:** every glass surface becomes `solid`; prepared entries are told apart by a dashed outline and the "Prepared" label instead of translucency.
- **Increased contrast:** plates go fully opaque, glass edges become 1px white at 60%, `ink-2` rises to 85%.
- **Nothing by appearance alone:** prepared/approved, good/problem and "not sure" each carry a word and an icon.
- **Keyboard:** a visible 2px `link` focus ring on every control.
- **Smallest width:** 320px, with the ornament buttons stacking.

## 9. The trade-off to decide

Blur is expensive to draw, and Profit OS's owners are largely on mid-range Android phones. Left unmanaged, a glass theme will stutter there and feel the opposite of premium.

Recommendation: keep the theme, with a budget.
- At most three blurred surfaces on screen at once (window, composer, tab pill).
- Rows inside a scrolling list are never individually blurred; prepared entries use a flat translucent tint inside the already-blurred window.
- The backdrop is a static gradient image, not an animated one.
- Where the browser lacks blur support, or the device reports low memory, the app uses the `solid` version automatically. It must look finished, not broken, in that mode.

The alternative is to make the solid version the default and offer glass only on capable devices. That is safer but gives most owners a plainer product.

## 10. Self-critique

- **Is this just "glassmorphism"?** The glass alone would be. What makes it Profit OS is that translucency carries meaning (prepared versus in the books) and the single approval sits on an ornament. Remove those two and it is a template.
- **What was removed:** an animated backdrop, a coloured accent on buttons, and glass on individual list rows. Each cost legibility or speed and added nothing.
- **Risk:** on a small phone the 12px of visible backdrop around the window costs width. If testing shows entry lines wrapping too often, the window goes edge to edge on phones and keeps its radius only at the top.

## 11. Next steps

1. Faaiz: yes or no to this direction, to "four tabs plus More", and to the blur trade-off in section 9.
2. Grok: finished screens from the brief in the main design (section 13) using these tokens, in Dusk and Daylight, including the reduced-transparency versions.
3. Build: tokens as CSS variables in one file, applied in Plan 5 of the build plan; a test page measuring frame rate on a mid-range Android phone before the theme is accepted.
