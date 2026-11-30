---
name: website-fast-dev
description: 'Build a complete, good-looking website, landing page, or marketing site fast, in one pass, without an open-ended design exploration phase. Use whenever the user asks to build, scaffold, mock up, or ship a site, landing page, portfolio, product page, or marketing page, especially with "quick"/"fast"/vague briefs, or to turn a rough idea or mockup into working code.'
metadata:
  source: imported from the synced claude.ai website-fast-dev skill (references/ folder not included)
  version: "1.0.0"
---

# Website Fast Dev

Most website requests die in one of two ditches: endless clarifying questions before anything gets built, or a generic template that looks like every other AI-built site (centered everything, purple gradient hero, Inter font, rounded card soup). This skill is the fast middle path — commit to one deliberate direction in minutes, build the real thing in one pass, then self-check it.

It borrows its shape from three real-world patterns worth knowing about: a "design intelligence" step that locks a style/palette/type decision *before* writing code (inspired by the `ui-ux-pro-max` skill), a "shotgun" step that generates a couple of divergent directions when the user is genuinely unsure rather than agonizing over one (inspired by `gstack`'s `/design-shotgun`), and a pre-ship checklist that catches the embarrassing stuff before the user sees it. You don't need those tools installed — the equivalents are built into this skill below.

## The core loop

1. **Read the brief, fill gaps with judgment, don't stall.** You need: who the site is for, what it's selling or saying, and roughly how many sections/pages. If the user's brief is missing one of these, make the obvious call (a portrait photographer's site is probably a one-page portfolio-plus-contact; a SaaS tool's is probably a landing page with a hero, feature grid, and pricing) and say so in one line as you start, rather than asking. Only ask a real question when a wrong guess would mean rebuilding from scratch (e.g. "is this a real product people will buy today, or a concept page?" matters because it changes whether you can write a price).

2. **Lock a design direction before writing a line of markup.** If this skill's `references/design-archetypes.md` is present in your skill folder, read it. If it isn't (e.g. only the top-level SKILL.md got installed), use the condensed version below. Either way, pick:
   - one **layout archetype** that fits the content (not just "landing page" — which *kind*: centered-statement, split-hero, editorial-grid, dashboard-utility, shop-grid, long-scroll narrative, single-column document)
   - one **type pairing** and one **color direction** that fit the subject, not a generic safe default
   - the **one or two anti-patterns** most likely to sneak in for this kind of site, so you know what to actively avoid

   Write these down as a short token list (4-6 named values) before building — this is your contract with yourself, so the page doesn't drift section to section. If the user has their own brand/design system, that always wins over anything here.

   **Condensed fallback** (use the full reference file instead if you have it):
   - *Type pairings* — confident serif display + simple grotesque body (craft/taste-led brands); geometric sans + humanist sans body (precise but warm tech); monospace accents + clean sans body (dev tools/data); warm slab/rounded display + neutral sans (approachable consumer); one typeface, weight contrast only (dashboards/utilities). Don't default to Inter or Space Grotesk without a reason.
   - *Color directions* — near-black/near-white + one saturated accent chosen for the subject; dark moody base + warm metallic/ember accent (premium/cinematic); soft paper base + muted accents (editorial/calm — but don't also default to a serif display and a terracotta accent, that exact trio is overused); high-contrast duotone (bold/youth/entertainment); grey-scale + semantic status colors only (dashboards).
   - *Standing anti-patterns regardless of archetype* — centering everything by default, a 100vh hero with nothing to show for the space, the same rounded card reused for every content type, emoji as section markers, a purple-to-blue gradient hero with no tie to the subject, motion that never settles, and any leftover placeholder copy.

   **If the user is genuinely torn between directions** (they say "not sure," "show me some options," or the brief itself pulls two ways — e.g. "playful but for enterprise buyers") — and only then — run the **shotgun step**: build 2, at most 3, small variant mockups (just the hero or one representative section) that commit to clearly different archetypes/palettes, show them together, and have the user pick before you build the rest. Don't shotgun by default; it's a tool for genuine indecision, not a default ritual that slows every request down.

3. **Build it in one real pass.** Write the whole thing — structure, content, styling, interactivity — rather than a skeleton you fill in later. Use real, specific copy for the subject (not lorem ipsum, not "Lorem Company Inc."); if you don't have real content, write placeholder copy that's obviously and specifically about this business, not generic. Where this session has an artifact or page-publishing tool, follow its own build/publish rules (they take precedence over anything below); where it doesn't, write the files directly (plain HTML/CSS/JS by default, or the user's named framework/stack).

4. **Self-check once, then ship.** Use `references/pre-ship-checklist.md` if your skill folder has it; otherwise run this condensed pass: readable contrast in every theme the page supports; stacks cleanly at phone width with no clipped or overlapping elements; every interactive element has a visible focus state; anything beyond a brief entrance animation respects `prefers-reduced-motion`; no leftover placeholder copy or invented prices/stats/testimonials presented as real; forms and links either work or are clearly not wired up yet. This is a fast pass, not a second design review — fix what you find, ship, and stop. Further polish is for the user to ask for once they've seen it.

## Why the order matters

Locking the design tokens *before* building is the single highest-leverage habit here — it's the difference between a page that reads as one considered thing and one that visibly changes its mind halfway down. Building in one real pass (step 3) rather than scaffolding-then-filling avoids the common failure where the structure gets built around placeholder content and then everything has to be resized once real copy goes in.

## Running this in Claude Code vs. claude.ai

- **Claude Code / a repo with a dev server:** write real files into the project (components, styles, pages — following whatever stack the repo already uses; don't introduce a new framework into an existing codebase without asking), start or point to the dev server, and tell the user the local URL. If it's a brand-new project with no stack specified, default to plain HTML/CSS/JS for a single page, or ask which framework for anything with routing/state.
- **claude.ai / Cowork with an artifact or page tool:** use that tool's own publish workflow (it has its own rules for fonts, CSP, libraries, and thumbnails — read its guide if one is offered, don't improvise around it). Build the whole page per the loop above, then publish once.

## Reference files

- `references/design-archetypes.md` — layout archetypes, type-pairing and color-direction starting points, and the anti-patterns to watch for per archetype. Read this at step 2 of every build.
- `references/pre-ship-checklist.md` — the fast pre-ship pass for step 4. Read this once per build, right before shipping.