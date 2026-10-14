# FA.AI Labs brand kit

Logo concepts, the full brand kit for the recommended concept, and concise
brand guidelines for FA.AI Labs.

**Start here:** [`guidelines/FA.AI-Labs-Brand-Guidelines.pdf`](guidelines/FA.AI-Labs-Brand-Guidelines.pdf) (15 pages).

## Logo concepts

Three different directions, each in 4 layouts × 4 colour versions (`logos/`):

| Concept | Idea |
|---|---|
| 1 · The Dot | Lowercase geometric `fa.ai`. The period and the i's tittle are the same square, the signature dot. |
| 2 · **The Shoulder** (recommended) | An A whose crossbar stops short, so its left half reads as an F. Square left shoulder for practical, round right shoulder for creative. Custom uppercase `FA.AI` lettering. |
| 3 · Modules | Abstract: three finished modules and one point being placed, the act of building. |

Every logo file is pure vector outlines; no font is needed to display it. The
kit, templates and guidelines use Concept 2. To switch concepts, change
`PRIMARY` in `source/export.mjs` and the logo paths in `kit/templates/`.

## Folder map

```
logos/                 3 concepts × {horizontal, stacked, wordmark, symbol} × {black, white, colour, reversed}.svg
kit/logo/svg|png/      chosen logo: SVG masters + transparent PNGs (large and -small)
kit/favicon/           favicon.svg, favicon.ico (16/32/48), pixel-grid 16 px, apple-touch-icon, icon-192/512
kit/social/            studio avatar, profile image, post, carousel ×3, story
kit/web/               header + footer, desktop (1440) and mobile (390)
kit/stationery/        business card (print PDF, 3 mm bleed), letterhead, invoice (PDF + PNG)
kit/presentation/      cover slides, ink and ivory (PNG + PDF)
kit/email/             email signature preview + 2x logo PNG for hosting
kit/product-endorsement/  "A product by FA.AI Labs" lockup, 4 versions
kit/icons/             8 icons on a 24 px grid
kit/motion/            logo reveal (respects reduced motion); static = kit/logo/svg/*symbol*
kit/templates/         editable HTML sources for every template, shared tokens in brand.css
guidelines/            guidelines source (index.html) and PDF
tests/size-test.png    16/24/32 px and header-size rendering of all concepts, light and dark
fonts/                 Space Grotesk + Inter (SIL OFL 1.1) with licences
source/                generators and export scripts
```

## Rebuilding

```bash
pip install fonttools
npm install                       # playwright, uses the local Chromium
python3 source/build_logos.py     # regenerate all logo SVGs + favicon/endorsement artwork
node source/export.mjs            # PNG/PDF exports for logo, favicons, templates, guidelines
npm run size-test                 # regenerate tests/size-test.png
```

## Colour

| Name | HEX | Use |
|---|---|---|
| Ink | `#171A18` | Logo, text, dark surfaces |
| Warm ivory | `#F5F3ED` | Main backgrounds |
| Chartreuse | `#D5F36B` | Highlights and filled fields only |
| Slate | `#626A65` | Secondary text on light |
| Soft stone | `#E3E5DD` | Dividers, supporting surfaces |
| Mist (added) | `#A9B0AB` | Secondary text on Ink (Slate is 3.15:1 there) |

Chartreuse on ivory is 1.12:1, so on light backgrounds it is only ever a field
behind Ink. Full contrast table and print guidance are in the guidelines.

## Still to do by a person

- Proof all print colours on the real stock; match chartreuse against a physical Pantone guide before choosing a spot colour. CMYK values given are starting conversions only.
- Fill the `[placeholders]` (names, email, phone, website, addresses) and replace "Real product screen" frames with actual screenshots.
- If a printer requires PDF/X or CMYK files, convert the PDFs in a professional layout tool.
- Native Illustrator (.ai) or Figma files are not included; the SVG masters import into both as editable vectors.
