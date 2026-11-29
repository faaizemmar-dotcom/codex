# Inked Clothes: rail redesign theme package

Theme code for the design approved on 29 Nov 2026 (plan §10): black + acid lime, floating-cluster landing, automatic Best Sellers, colour-swatch showcase, a hanging rail driven by page scroll, and a new product page.

It plugs into a copy of the live theme ("Copy of inkedclothes-redefined"). It adds its own sections and leaves the header, footer, cart and checkout as they are. **Nothing here publishes anything.**

## What's in it

| File | What it does |
|---|---|
| `theme/sections/inked-cluster-hero.liquid` | Landing hero: garments float around the headline and drift apart on scroll; pointer parallax on desktop. Uses a collection, or up to 8 hand-picked garment blocks (with optional cut-out images). |
| `theme/sections/inked-best-sellers.liquid` | "Best Sellers" grid. Order comes from the chosen collection's sort order, so pick a collection sorted **Best selling** and the ranking fills itself as orders come in. |
| `theme/sections/inked-swatch-showcase.liquid` | One product at a time; colour swatches swap the image, name, price and link. Look blocks (product + colour name + optional swatch colour) or a collection fallback. Auto-advances, stops on interaction. |
| `theme/sections/inked-rail.liquid` | The rail: garments on hangers with lime price tags. Vertical scroll moves the rail sideways in 3D; hover/focus lifts a garment forward and dims the rest; click opens the product. On a collection page it shows that collection. |
| `theme/sections/inked-main-product.liquid` | Product page: large photo on a hanging rail, thumbnails, colour swatches (Shopify swatch colour, then variant photo), size chips with sold-out marking, quantity, Add to cart, Shop Pay instalments line, Buy it now, description, COD note, collapsible rows. |
| `theme/snippets/*` | Price (uses `money`), hanger drawing, showcase look. |
| `theme/assets/inked.css`, `inked.js` | Styles and behaviour as custom elements (works with the theme editor reloading sections). No libraries. |
| `theme/templates/*` | New home page, product page, and `collection.rail` (the full-page rail at `/collections/all?view=rail`). |
| `theme/locales/inked.en.json` | Storefront strings, merged into `en.default.json` by the installer. |
| `install.sh` | Merges the package into a pulled copy of the theme. Never touches the source folder. |
| `preview/` | Local preview with drawn stand-in garments and sample prices, plus screenshots. |

All copy, products, collections, images and colours can be changed in the theme editor.

## Behaviour notes

- **Reduced motion:** with "reduce motion" switched on in the device settings, floating, swaying and scroll-jacking all turn off. The rail becomes a normal sideways swipe.
- **Mobile:** the same rail works with vertical swipes. The cluster shows 6 garments on phones instead of 8.
- **Colours as separate products:** the striped shirts are currently three separate products. The product page's "Other colours" block can link them as swatches, through a product metafield `custom.colour_siblings` (list of products). Once colours become real variants of one product, the colour swatches work on their own and the metafield isn't needed.
- **Old product page:** the installer keeps it as the alternate template `product.legacy`.
- **Collection pages:** the installer puts the rail above the theme's existing product grid, so filters and sorting are kept.

## Install into an unpublished copy (Shopify CLI, on your computer)

The steps below were not run against the store from this session: the Shopify connector needed a fresh sign-in.

1. Pull the live theme (replace the ID with the live theme's ID from `shopify theme list`):

```bash
shopify theme pull --store inked-clothes-india.myshopify.com --theme <LIVE_THEME_ID> --path inked-base
```

2. Merge the package:

```bash
./install.sh inked-base inked-rail
```

3. Upload as a **new unpublished** theme. Name it "Inked – Rail 2026-11-29" when prompted:

```bash
cd inked-rail && shopify theme push --store inked-clothes-india.myshopify.com --unpublished
```

4. Open the preview link the CLI prints, then check home, `/collections/all?view=rail`, a collection and a product page, on a phone and on desktop.

`--unpublished` creates a separate theme; the live store does not change. Publishing is a separate decision: Online Store → Themes → Publish, only on your yes.

## Store-admin steps (need your yes; they change store data, not the theme)

1. **Best Sellers collection:** create an automated collection "Best Sellers" (handle `best-sellers`) with the condition "Price is greater than 0" and sort order **Best selling**. The home page already points at that handle.
2. **Check collection handles:** the home page expects `new-arrivals` (cluster and rail) and `hoodies` (showcase). If the handles differ, pick the right collections in the theme editor.
3. **Optional, while colours are separate products:** add the metafield definition `custom.colour_siblings` (Product → list of products) and fill it on the three striped shirts and the hoodies.
4. **Later (catalog plan §5):** merge each garment's colours into one product with Colour + Size variants, and switch the T-shirts/Hoodies collection rules from title matching to product type or tag. Old products get archived, never deleted.

## Verification done here

- Shopify Theme Check (`@shopify/theme-check-node` 4.0.2), run on a merged test theme: 0 issues in the package. The checker was confirmed working: planted errors were caught (unknown filter, missing snippet, missing translation key, unclosed tag).
- `install.sh` tested on a stub theme, including one-line and multi-line `/* */` JSON headers. Existing translations and the original collection grid were kept.
- Browser test (Chromium, 1440×900 and 390×844) on the local preview:
  - no script errors
  - the rail moves exactly with scroll progress, and hover lifts the garment under the pointer
  - showcase swatches update image, title, price and link
  - product colour/size switching updates the variant ID, price, compare-at price, photo and URL; sold-out combinations disable the button
  - reduced motion switches the rail to swipe mode
- **Not yet verified:** rendering inside the real Canvas-based theme with real product photos (this needs the store), the real collection handles, and how the theme's sticky header interacts with the rail. If the header covers the rail heading, raise the rail's "Space for sticky header" setting.
