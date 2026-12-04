# Profit OS — the app's look: thread, glass and gold

Status: **not used.** On 4 December 2026 Faaiz said "Keep a basic vision os ui design": the app keeps the neutral visionOS glass in `2026-12-03-profit-os-ui-design.md`, with no thread image, gold or ExodeUI components. Kept for the record. Originally a draft for Faaiz's approval, 3 December 2026. It changes the look of the app screens only. It replaces sections 5.1 to 5.4 of `2026-12-03-profit-os-ui-design.md` (the approved screen design) and the palettes in `2026-12-03-profit-os-visionos-theme.md`. Every other section of the approved screen design stands unchanged. Under the studio rules Grok owns the finished look; this is the direction and the values to start from.

## 1. Intent

Faaiz collected three references (a flying perspective grid, a cinematic serif hero with liquid glass, and his own thread image in black, green and gold) and wants them as the look of the Profit OS app itself, the accountant's screens. A marketing site was built from them by mistake; it stays in `docs/design/profit-os-site/` as a reference only.

The job of every screen is unchanged: let the owner see what the accountant prepared and trust the numbers.

## 2. What Faaiz decided

1. **New look, same screens.** The approved screens, layout and talk bar stay.
2. **Glass components:** first decided as Profit OS's own, drawn to match `fluid-design-io/vision-ui` (which has no licence, so its code never enters the app). Later the same day Faaiz chose ExodeUI's Liquid Glass components for the controls; see 7.1. Profit OS's own components remain for windows, entry tiles and anything ExodeUI does not cover or fails the trial on.
3. **The thread image sits behind every screen.** The flying grid appears in two places only: the sign-in screen, and while the accountant is reading what the owner sent.
4. **Two thread images, dark and light.** Faaiz supplied a black, green and gold image and then a white and gold one. The writer reads the second as the light version: the app follows the phone's light or dark setting, as the approved screen design said. *(Faaiz sent the image without a note; this reading needs his yes.)*

The images are in `docs/design/backdrops/` as `threads-dark.jpg` (1008×1792) and `threads-light.jpg` (912×2128).

## 3. Goals, non-goals, anti-goals

- **Goals:** a look that is recognisably Profit OS; figures as easy to read as in the approved design; smooth on a mid-range Android phone.
- **Non-goals:** new screens or navigation; a marketing site; a switch inside the app for light or dark.
- **Anti-goals:** money figures sitting directly on the image; decoration that moves while the owner is reading numbers; any third-party code without a licence.

## 4. Approaches considered

| Approach | Trade-off | Outcome |
|---|---|---|
| Thread image everywhere (dark and light), grid for sign-in and "working" | Still backdrop, so figures stay readable and blur stays cheap. The grid keeps a meaning: the accountant is working. | **Chosen** |
| Grid behind every screen | Most striking. Constant motion behind figures tires the eye and costs frames on cheap phones. | Chosen first, then replaced |
| Image as sky, grid as floor, on every screen | Uses both, but two strong textures compete with the glass for attention. | Not chosen |
| Thread image only, no grid | Calmest and simplest. Loses the one piece of motion that says "working". | Not chosen |

## 5. The visual system (replaces 5.1 to 5.4 of the screen design)

### 5.1 The room, the glass, the solid

- **Room:** the thread image for the phone's setting (dark or light), fixed, covering the screen, under a scrim of the room's base colour so glass and text read over the gold. It does not move or scroll with the content.
- **Glass:** translucent surface (dark in the dark room, milky in the light room) with background blur and a thin light edge, brightest at the top-left and bottom-right corners. Used for windows, ornaments (the talk bar, the approval bar, the tab pill) and prepared entries.
- **Plate:** a darker recess inside glass, for rows, entry lines and fields.
- **Solid:** fully opaque, in the opposite tone to the room: cream with dark ink in the dark room, dark ink with cream text in the light room. Used for entries in the books, the one main button, and the selected chip. Inverting it in the light room keeps prepared and in-the-books far apart; white solid on milky glass was too close, which was the open problem in the earlier light mock.
- **The signature is unchanged:** glass means prepared, solid means in the books, and each also carries a word and a mark.
- **Three layers only:** room, window, ornament.

### 5.2 Tokens

| Token | Dark room | Light room | Role |
|---|---|---|---|
| `base` | `#050806` | `#FBF6EC` | Colour behind the image; the scrim colour |
| `scrim` | `base` at 72% (top) to 55% (bottom) | `base` at 70% (top) to 50% (bottom) | Over the image on every screen |
| `glass` | `rgba(12,18,15,.46)`, blur 36px, saturation 150% | `rgba(255,255,255,.55)`, same blur | Windows, ornaments |
| `glass-edge` | white 30% at the lit corners, 8% elsewhere | white 95% at the lit corners, `#2A1A12` 8% elsewhere | Edge of every glass surface |
| `tile` | white at 9% | white at 45% | Prepared entries, unselected chips |
| `plate` | `rgba(0,0,0,.30)` | `rgba(255,255,255,.62)` | Rows, entry lines, fields |
| `ink` / `ink-2` | white 92% / white 66% | `#2A1A12` / `#5A4A3E` | Text on glass |
| `solid` / `solid-ink` | `#FFF8F2` / `#2A1A12` (15.9:1) | `#2A1A12` / `#FFF8F2` (15.9:1) | In-the-books entries, main button, selected chip |
| `gold` / `gold-ink` | `#F0B04A` / `#1C130A` (9.6:1) | `#F0B04A` / `#2A1A12` (8.8:1) | The talk button. Nothing else is filled gold |
| `label` | `#F0B04A` (10.6:1 on `base`) | `#7A5200` (6.6:1 on cream, 5.6:1 on pale gold) | Small uppercase labels |
| `grid` | `#F0B04A` | `#B8801C` | The flying grid's lines and horizon |
| `glow` | `#0F3D2C` at low opacity | `#F0B04A` at low opacity | Soft glow behind a window |
| `good` / `problem` / `attention` | `#0B6B4A` / `#B3261E` / `#7A4F00` on cream (6.2:1) | `#7EE8C0` / `#FF8A80` / `#FFD166` on dark solid | Text on solid only |
| `focus` | `#F0B04A`, 2px, 4px offset | `#2A1A12`, 2px, 4px offset | Keyboard focus ring |

Rules that follow from the numbers:

- White text on gold is 1.9:1 and is never used. Text on gold is always `gold-ink`.
- Bright gold is never text in the light room (1.9:1 on white); labels there use the deep gold `label` value.
- The light image is mostly bright gold and white, so it needs its scrim more than the dark one does. `ink-2` on the brightest pale gold measures 6.8:1 with no scrim at all; that is the floor, not the target.
- Status on glass is a small solid pill with the word and a mark. Coloured text is never set directly on glass.
- Contrast for text on glass must be measured over the brightest gold part of each image, with the scrim, before sign-off. Targets: 4.5:1 under 18px, 3:1 above. If a pair fails, the scrim gets darker; the text does not get lighter in weight.

### 5.3 Type, shape, icons

- **Titles:** Instrument Serif (open font), regular weight, for screen titles, window titles and business names. Tight leading (1.0 to 1.05) and slightly negative tracking at large sizes.
- **Everything else:** Inter. Money figures are always Inter, semibold, with tabular numerals and Indian grouping (₹1,20,000). Instrument Serif has one weight and no tabular numerals, so it is never used for figures.
- **Scale:** hero figure 48/600 (Inter), title 28 (serif), body 17/500, secondary 15/500, label 13/600. No weight lighter than medium on glass. Everything scales with the phone's text-size setting; an entry line wraps its amount onto its own line and never truncates it.
- **Shape:** window radius 36, tile 24, plate 18, ornaments and buttons fully rounded. Touch targets 48px, 8px apart.
- **Icons:** one open-licence rounded line set, stroke matched to adjacent text.

### 5.4 Motion

- A reply window rises from the talk bar (300ms); the window behind dims to 60% and scales to 0.96.
- On approval, each entry turns from glass to solid, top to bottom, 60ms apart.
- Controls respond on press, not on release (scale 0.97 over 100ms).
- **The grid** (section 6) is the only continuous motion in the app.
- Reduced motion: the first two become cross-fades and the grid is still.

## 6. The flying grid

A gold grid on a plane tilted back to a glowing horizon, rows sliding toward the viewer. Pure CSS; no canvas, no script loop. The working component is `docs/design/profit-os-site/src/components/backgrounds/AzimuthGrid.tsx`.

- **Sign-in and setup:** the grid fills the lower part of the screen under the thread image's sky, at full strength, with the scan band sweeping.
- **While the accountant is working:** from the moment the owner sends something until the reply window appears, the grid fades in across the lower part of the screen behind the talk bar, with the scan band. When the reply arrives it fades out. This is the "working" signal; it also carries the word "Working" on the talk bar, so the meaning never rests on the animation alone.
- **Everywhere else:** no grid.
- **It stops** when the phone asks for reduced motion, when the device reports low memory, and when the app is in the background. The still grid must look finished.

## 7. Components to build (Profit OS's own)

Named for their job. Each is built once and used on every screen.

| Component | Job |
|---|---|
| `Room` | The fixed image, scrim and optional grid |
| `Window` | A glass panel holding one screen or one reply |
| `Ornament` | A floating glass bar: talk bar, approval bar, tab pill |
| `Tile` | One entry: glass when prepared, solid when in the books |
| `Plate` | A recessed row or field |
| `Button` | Main (solid), quiet (glass), talk (gold) |
| `StatusPill` | A solid pill with a word and a mark |

### 7.1 Component reference: ExodeUI's Liquid Glass gallery

Faaiz supplied `exodeui.com/exode-galleries/liquid-glass/` "for full UI needs". It shows 24 iOS-style liquid glass components in six groups. Read on 3 December 2026:

- They are **not code**. Each opens in the ExodeUI editor, is exported as a file, and is played in an app by ExodeUI's own runtime. The terms say the runtime and renderer are ExodeUI's property; what you design is yours.
- The gallery says the studio is in the free plan. The pricing page lists "Live runtime export" and "Full React & Swift runtime" under the paid Professional plan (USD 6.30 per user per month, billed yearly).

**Faaiz's decision (3 December, after the note below was written):** use the ExodeUI components themselves. What that involves, checked the same day:

- The runtime is the npm package `exodeui` (7.2.27, about 4.8 MB unpacked, needs `three`). It draws each component on a canvas through `ExodeUICanvas`; React state reaches it through named inputs (`setInputText`, `setInputBool`, `fireTrigger`). An `ExodeSEO` component provides an "accessible HTML overlay".
- Components are pulled with the CLI (`exode designs`, `exode add`) or exported from the editor. Both need Faaiz's ExodeUI account; a new account has a 30-day trial, after which exporting needs a paid plan. The CLI package's licence is proprietary; the runtime package states no licence in its `package.json`.
- **Not yet tested, and required before the app is built on it:** that a screen reader reads the figures and buttons, that text follows the phone's text-size setting, that the "glass to solid" approval can be driven from app state, and the frame rate on a mid-range Android phone. Money figures and entry lists stay real page text whatever the result; ExodeUI is used for the chrome (bars, buttons, controls, menus).

The earlier note, kept for the record:

**Writer's call:** use the gallery as the checklist of components and as the visual reference for how each should look and move, and build them as Profit OS's own components (decision 2). Reasons: the app's text and figures must be real page text for screen readers, text-size settings and Indian number formatting; a played animation file cannot be assumed to give that, and this was not tested. It would also make the whole UI depend on one vendor's runtime. If Faaiz wants the ExodeUI runtime itself, that is a new decision and needs a test of accessibility and of speed on a mid-range Android phone first.

One honest limit: the gallery's glass bends what is behind it (refraction). In a browser that needs effects only some browsers support. Profit OS's glass will blur and light what is behind it, with refraction added only where the browser supports it and never required.

| Gallery component | Used in Profit OS for |
|---|---|
| Tab bar | The floating tab pill: Today, Owed, I owe, Profit, More |
| Navigation bar | Window header: business switcher, back, screen title |
| Toolbar, Grouped buttons | The approval bar: "All correct" and "Change" |
| Search bar | Search in Papers and parties; the talk bar's typing state |
| Capsule and Labelled buttons | Main, quiet and talk buttons |
| Round buttons | Attach, microphone, close |
| Segmented control | Cash beside book profit; Today, Week, Month |
| Stepper | Correcting a quantity (loads, tonnes) in a prepared entry |
| Toggle list | Settings |
| Notification, Notification stack | The accountant's follow-up question; overdue dues |
| Live Activity | The "Working" state on the talk bar |
| Context menu | Actions on an entry: open the paper, change, reverse |
| Alert | Confirming a reversal, or deleting the account |
| Mini player, Now Playing | Playing back a voice note |
| Slider card, Tall sliders, Edit menu, Connectivity, Round controls, Lock Screen buttons | Not needed in version one |

No code is copied from `vision-ui`. The copied files in `docs/design/profit-os-site/src/components/vision-ui/` stay in that prototype only and never enter the `profit-os` repository.

## 8. Accessibility and performance

- **Reduced transparency:** every glass surface becomes an opaque dark surface; prepared entries are told apart by a dashed outline and the word "Prepared".
- **Increased contrast:** plates go opaque, glass edges become 1px white at 60%, `ink-2` rises to 85%.
- **Blur budget:** at most three blurred surfaces on screen at once (window, talk bar, tab pill). Rows inside a scrolling list are never individually blurred.
- **The image:** shipped in three widths with the browser choosing, so a phone does not download a desktop file. The current files are 1008×1792 (825 KB) and 912×2128 (712 KB); both need larger, compressed exports for tablets and desktops. Only the image for the phone's current setting is downloaded.
- **Acceptance test:** a test page measured on a mid-range Android phone. The look is accepted only if scrolling a list of 50 entries and the working grid both hold a steady frame rate there. If the grid fails, that class of phone gets the still grid.

## 9. Calls made by the writer, for Faaiz to check

1. **The white and gold image is the light version.** The app follows the phone's setting; there is no switch inside the app. If Faaiz meant the white image to replace the dark one, the dark column of the token table is dropped and nothing else changes.
   - In the light room, in-the-books entries and the main button are dark with cream text (see 5.1).
2. **Gold is reserved** for the talk button and the grid. The main "All correct" button stays solid cream, as approved, so the two most important controls never look alike.
3. **Figures stay in Inter.** Only titles and names use the serif.
4. **The two thread images are the only backdrops.** The same pair for every business. Per-business backdrops are not in version one.
5. **The images' rights.** Both were generated with Grok. Faaiz should confirm he may use it commercially before launch.

## 10. Left to the builder

- Exact scrim strength, after measuring contrast over the brightest gold.
- The image's crop and focal point at each screen shape.
- The grid's fade timing around the working state.

## 11. Next step

On approval: update section 5 of the screen design to point here, and build Plan 5 (the app screens) from this document. Nothing in Plans 1 to 4 depends on it.
