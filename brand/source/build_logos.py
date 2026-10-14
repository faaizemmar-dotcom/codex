#!/usr/bin/env python3
"""FA.AI Labs logo generator.

Builds every logo concept, layout and colour version as clean SVG from one set
of geometric rules, so proportions stay consistent and any change can be
re-generated. All lettering is converted to outlines: no font is needed to
display the logo files.

Usage:  python3 brand/source/build_logos.py
Needs:  fonttools (pip install fonttools) and the fonts in brand/fonts/.
"""
import json
import os
import tempfile

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONTS = os.path.join(ROOT, "fonts")
OUT = os.path.join(ROOT, "logos")

# ---------------------------------------------------------------- colour tokens
INK = "#171A18"
IVORY = "#F5F3ED"
CHARTREUSE = "#D5F36B"
SLATE = "#626A65"
STONE = "#E3E5DD"
WHITE = "#FFFFFF"

# role -> colour for each version. "tile" is the chartreuse field that sits
# behind a symbol in the colour version (chartreuse is never used as a thin
# mark on a light background: it has almost no contrast against ivory).
VERSIONS = {
    "black": {"main": INK, "accent": INK, "secondary": INK, "tile": None},
    "white": {"main": WHITE, "accent": WHITE, "secondary": WHITE, "tile": None},
    "colour": {"main": INK, "accent": INK, "secondary": SLATE, "tile": CHARTREUSE},
    "reversed": {"main": IVORY, "accent": CHARTREUSE, "secondary": IVORY, "tile": None},
}
VERSION_NOTES = {
    "black": "Ink on transparent. For light backgrounds and one-colour print.",
    "white": "White on transparent. For dark or photographic backgrounds.",
    "colour": "Ink with chartreuse field and slate descriptor. For light backgrounds.",
    "reversed": "Ivory with chartreuse accent. For ink or other dark backgrounds.",
}
PREVIEW_BG = {"black": IVORY, "white": INK, "colour": IVORY, "reversed": INK}


def n(v):
    """Compact number formatting for path data."""
    v = round(v, 2)
    return str(int(v)) if v == int(v) else f"{v:g}"


class Piece:
    """A group of (path data, role) parts with its own 0,0-origin box."""

    def __init__(self, parts, w, h):
        self.parts, self.w, self.h = parts, w, h


def rect(x, y, w, h):
    return f"M{n(x)} {n(y)}H{n(x + w)}V{n(y + h)}H{n(x)}Z"


def circle(cx, cy, r, ccw=False):
    """Circle as two arcs. ccw=True reverses direction (cuts a hole under nonzero)."""
    s = 0 if ccw else 1
    return (f"M{n(cx - r)} {n(cy)}A{n(r)} {n(r)} 0 1 {s} {n(cx + r)} {n(cy)}"
            f"A{n(r)} {n(r)} 0 1 {s} {n(cx - r)} {n(cy)}Z")


# ------------------------------------------------------------ outlined type
_font_cache = {}


def font_instance(weight):
    if weight not in _font_cache:
        f = TTFont(os.path.join(FONTS, "SpaceGrotesk[wght].ttf"))
        inst = instantiateVariableFont(f, {"wght": weight})
        tmp = os.path.join(tempfile.gettempdir(), f"fa-sg-{weight}.ttf")
        inst.save(tmp)
        _font_cache[weight] = TTFont(tmp)
    return _font_cache[weight]


def outline_text(text, cap, weight=500, tracking=0.0):
    """Outline `text` in Space Grotesk. Returns (path d, ink width).

    Caps sit with their top at y=0 and baseline at y=cap; ink starts at x=0.
    tracking is in em.
    """
    f = font_instance(weight)
    gs, cmap = f.getGlyphSet(), f.getBestCmap()
    upm, capu = f["head"].unitsPerEm, f["OS/2"].sCapHeight
    s = cap / capu
    pen = SVGPathPen(gs, ntos=n)
    bp = BoundsPen(gs)
    x = 0.0
    for ch in text:
        g = gs[cmap[ord(ch)]]
        t = (s, 0, 0, -s, x, cap)
        g.draw(TransformPen(pen, t))
        g.draw(TransformPen(bp, t))
        x += (g.width + tracking * upm) * s
    x0, _, x1, _ = bp.bounds
    d = pen.getCommands()
    return d, x0, x1 - x0


def text_piece(text, cap, weight=500, tracking=0.0, role="secondary"):
    d, x0, w = outline_text(text, cap, weight, tracking)
    return Piece([(f'<g transform="translate({n(-x0)} 0)">', None), (d, role), ("</g>", None)], w, cap)


# ---------------------------------------------------- concept 1: the dot (fa.ai)
# Lowercase geometric lettering. x-height 70, ascender 100, stroke 16.
# The period and the tittle of the i are the same square: the signature dot.
C1W = 16


def c1_f():
    d = ("M8 24A24 24 0 0 1 32 0H46V16H32A8 8 0 0 0 24 24V30H40V46H24V100H8"
         "V46H0V30H8Z")
    return [(d, "main")], 46


def c1_a(x=0):
    r, ri = 35, 35 - C1W
    d = circle(x + 35, 65, r) + circle(x + 35, 65, ri, ccw=True) + rect(x + 54, 30, C1W, 70)
    return [(d, "main")], 70


def c1_dot(x=0, y=100 - C1W):
    return [(rect(x, y, C1W, C1W), "accent")], C1W


def c1_i(x=0):
    return [(rect(x, 30, C1W, 70), "main"), (rect(x, 0, C1W, C1W), "accent")], C1W


def shift(parts, dx, dy=0):
    out = []
    for d, role in parts:
        if role is None:
            out.append((d, None))
        else:
            out.append((f'<g transform="translate({n(dx)} {n(dy)})">', None))
            out.append((d, role))
            out.append(("</g>", None))
    return out


def sequence(items):
    """items: list of (parts, width, gap_after). Returns Piece."""
    parts, x = [], 0
    for i, (p, w, gap) in enumerate(items):
        parts += shift(p, x)
        x += w + (gap if i < len(items) - 1 else 0)
    return parts, x


def c1_wordmark():
    f, fw = c1_f()
    a, aw = c1_a()
    dot, dw = c1_dot()
    i, iw = c1_i()
    parts, w = sequence([(f, fw, 5), (a, aw, 11), (dot, dw, 11), (a, aw, 13), (i, iw, 0)])
    return Piece(parts, w, 100)


def c1_symbol():
    """'fa.' set inside a square: the first syllable and the signature dot."""
    f, fw = c1_f()
    a, aw = c1_a()
    dot, dw = c1_dot()
    parts, w = sequence([(f, fw, 5), (a, aw, 11), (dot, dw, 0)])
    return Piece(parts, w, 100)


# --------------------------------------------- concept 2: the shoulder (FA.AI)
# Uppercase geometric lettering, cap height 100, stroke 20. Every A has a square
# left shoulder (practical) and a round right shoulder (creative).
C2W = 20


def c2_F():
    d = "M0 0H58V20H20V40H48V60H20V100H0Z"
    return [(d, "main")], 58


def c2_A(W=76, R=44, w=C2W, bar=(54, 74)):
    ri = R - w
    outer = (f"M0 100V0H{n(W - R)}A{R} {R} 0 0 1 {n(W)} {n(R)}V100H{n(W - w)}"
             f"V{n(bar[1])}H{n(w)}V100Z")
    hole = (f"M{n(w)} {n(w)}V{n(bar[0])}H{n(W - w)}V{n(R)}"
            f"A{ri} {ri} 0 0 0 {n(W - R)} {n(w)}Z")
    return [(outer + hole, "main")], W


def c2_I():
    return [(rect(0, 0, C2W, 100), "main")], C2W


def c2_dot():
    return [(rect(0, 100 - C2W, C2W, C2W), "accent")], C2W


def c2_wordmark():
    F, fw = c2_F()
    A, aw = c2_A()
    I, iw = c2_I()
    dot, dw = c2_dot()
    parts, w = sequence([(F, fw, 9), (A, aw, 13), (dot, dw, 13), (A, aw, 18), (I, iw, 0)])
    return Piece(parts, w, 100)


def c2_symbol():
    """The monogram: an A whose crossbar stops short, so its left half is an F."""
    W, R, w, gap = 84, 50, 23, 17
    ri = R - w
    bar_top, bar_bot = 46, 46 + w
    leg_in = W - w
    d = (f"M0 100V0H{n(W - R)}A{R} {R} 0 0 1 {n(W)} {n(R)}V100H{n(leg_in)}V{n(R)}"
         f"A{ri} {ri} 0 0 0 {n(W - R)} {n(w)}H{n(w)}V{n(bar_top)}H{n(leg_in - gap)}"
         f"V{n(bar_bot)}H{n(w)}V100Z")
    return Piece([(d, "main")], W, 100)


# ------------------------------------------------- concept 3: modules (abstract)
def c3_symbol():
    """Three finished modules and one point being placed: the act of building."""
    g, m = 8, 46
    tl = rect(0, 0, m, m)
    tr = f"M{m + g} {m}V0A{m} {m} 0 0 1 100 {m}Z"
    bl = f"M{m} {m + g}H0A{m} {m} 0 0 0 {m} 100Z"
    dot = rect(m + g, m + g, 22, 22)
    return Piece([(tl + tr + bl, "main"), (dot, "accent")], 100, 100)


def c3_wordmark():
    """Space Grotesk Bold, re-spaced, with its round period replaced by a square
    dot drawn to the stem weight, echoing the symbol's placed module."""
    cap = 100
    fa, x0a, wa = outline_text("FA", cap, 700, -0.02)
    ai, x0b, wb = outline_text("AI", cap, 700, -0.02)
    stem = 132 / 700 * cap  # Space Grotesk Bold stem width (I glyph ink width)
    gap = 12
    parts = [(f'<g transform="translate({n(-x0a)} 0)">', None), (fa, "main"), ("</g>", None)]
    x = wa + gap
    parts += [(rect(x, cap - stem, stem, stem), "accent")]
    x += stem + gap
    parts += [(f'<g transform="translate({n(x - x0b)} 0)">', None), (ai, "main"), ("</g>", None)]
    return Piece(parts, x + wb, cap)


# --------------------------------------------------------------- composition
def place(piece, x, y, s=1.0):
    head = f'<g transform="translate({n(x)} {n(y)}) scale({n(s) if s != 1 else 1})">'
    return [(head, None)] + piece.parts + [("</g>", None)]


def labs(cap=30, tracking=0.28):
    return text_piece("LABS", cap, 500, tracking)


def tile_d(side, style):
    if style == "shoulder":  # square corners with one round shoulder, from concept 2
        r = side * 0.34
        return f"M0 0H{n(side - r)}A{n(r)} {n(r)} 0 0 1 {n(side)} {n(r)}V{n(side)}H0Z"
    r = side * 0.22
    return (f"M{n(r)} 0H{n(side - r)}A{n(r)} {n(r)} 0 0 1 {n(side)} {n(r)}"
            f"V{n(side - r)}A{n(r)} {n(r)} 0 0 1 {n(side - r)} {n(side)}"
            f"H{n(r)}A{n(r)} {n(r)} 0 0 1 0 {n(side - r)}V{n(r)}A{n(r)} {n(r)} 0 0 1 {n(r)} 0Z")


def tiled(symbol, style, pad=0.24):
    """Symbol centred on a chartreuse field (role 'tile')."""
    side = max(symbol.w, symbol.h) * (1 + 2 * pad)
    parts = [(tile_d(side, style), "tile")]
    parts += place(symbol, (side - symbol.w) / 2, (side - symbol.h) / 2)
    return Piece(parts, side, side)


def horizontal(symbol, word, sym_h=140, sym_gap=56, labs_gap=32):
    lb = labs(cap=36, tracking=0.24)
    s = sym_h / symbol.h
    sw = symbol.w * s
    top = -(sym_h - 100) / 2
    parts = place(symbol, 0, top, s)
    x = sw + sym_gap
    parts += place(word, x, 0)
    x += word.w + labs_gap
    parts += place(lb, x, 100 - lb.h)
    return parts, (0, top, x + lb.w, sym_h)


def stacked(symbol, word, sym_h=170, gap1=56, gap2=34):
    lb = labs(cap=30, tracking=0.5)
    s = sym_h / symbol.h
    sw = symbol.w * s
    W = max(sw, word.w, lb.w)
    parts = place(symbol, (W - sw) / 2, 0, s)
    y = sym_h + gap1
    parts += place(word, (W - word.w) / 2, y)
    y += 100 + gap2
    parts += place(lb, (W - lb.w) / 2, y)
    return parts, (0, 0, W, y + lb.h)


def inline_wordmark(word, labs_gap=30):
    """Wordmark-led horizontal lockup (no symbol)."""
    lb = labs(cap=36, tracking=0.24)
    parts = place(word, 0, 0) + place(lb, word.w + labs_gap, 100 - lb.h)
    return parts, (0, 0, word.w + labs_gap + lb.w, 100)


def stacked_wordmark(word, gap=34):
    lb = labs(cap=30, tracking=0.5)
    W = max(word.w, lb.w)
    parts = place(word, (W - word.w) / 2, 0) + place(lb, (W - lb.w) / 2, 100 + gap)
    return parts, (0, 0, W, 100 + gap + lb.h)


def compact(word, gap=22):
    lb = labs(cap=28, tracking=0.42)
    parts = place(word, 0, 0)
    parts += place(lb, word.w - lb.w, 100 + gap)
    return parts, (0, 0, word.w, 100 + gap + lb.h)


def symbol_only(symbol):
    return place(symbol, 0, 0), (0, 0, symbol.w, symbol.h)


# ------------------------------------------------------------------- writing
def render_svg(parts, bbox, version, title, background=None):
    colours = VERSIONS[version]
    x, y, w, h = bbox
    body = []
    for d, role in parts:
        if role is None:
            body.append(d)
        elif colours.get(role):
            body.append(f'<path fill="{colours[role]}" d="{d}"/>')
    bg = ""
    if background:
        bg = f'<rect x="{n(x)}" y="{n(y)}" width="{n(w)}" height="{n(h)}" fill="{background}"/>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{n(x)} {n(y)} {n(w)} {n(h)}" '
            f'width="{n(w)}" height="{n(h)}" role="img" aria-label="{title}">'
            f'<title>{title}</title>{bg}{"".join(body)}</svg>\n')


CONCEPTS = {
    "concept-1-dot": {
        "name": "The Dot",
        "word": c1_wordmark,
        "symbol": c1_symbol,
        "tile": "round",
        "wordmark_led": True,
        "symbol_label": "fa. symbol",
    },
    "concept-2-shoulder": {
        "name": "The Shoulder",
        "word": c2_wordmark,
        "symbol": c2_symbol,
        "tile": "shoulder",
        "symbol_label": "FA monogram",
    },
    "concept-3-modules": {
        "name": "Modules",
        "word": c3_wordmark,
        "symbol": c3_symbol,
        "tile": "round",
        "symbol_label": "modules symbol",
    },
}

LAYOUTS = {
    "horizontal": "primary horizontal logo",
    "stacked": "stacked logo",
    "wordmark": "compact wordmark",
    "symbol": "standalone symbol",
}


def build_layout(cfg, layout, version):
    word, symbol = cfg["word"](), cfg["symbol"]()
    if VERSIONS[version]["tile"]:
        symbol = tiled(symbol, cfg["tile"])
    if cfg.get("wordmark_led") and layout == "horizontal":
        return inline_wordmark(word)
    if cfg.get("wordmark_led") and layout == "stacked":
        return stacked_wordmark(word)
    if layout == "horizontal":
        return horizontal(symbol, word, sym_h=160 if VERSIONS[version]["tile"] else 140)
    if layout == "stacked":
        return stacked(symbol, word, sym_h=200 if VERSIONS[version]["tile"] else 170)
    if layout == "wordmark":
        return compact(word)
    return symbol_only(symbol)


# ------------------------------------------------------------ kit extras
KIT = os.path.join(ROOT, "kit")
MIST = "#A9B0AB"  # secondary text on ink (added: slate fails contrast on dark)


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as fh:
        fh.write(text)


def svg_doc(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {n(w)} {n(h)}" width="{n(w)}" '
            f'height="{n(h)}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n')


def favicon_16():
    """Pixel-aligned 16 px drawing of the monogram: wider gap, 3 px strokes."""
    tile = '<path fill="%s" d="M0 0H11A5 5 0 0 1 16 5V16H0Z"/>' % CHARTREUSE
    glyph = ("M3 14V2H8A5 5 0 0 1 13 7V14H10V7A2 2 0 0 0 8 5H6V8H8V11H6V14Z")
    return svg_doc(16, 16, tile + f'<path fill="{INK}" d="{glyph}"/>', "FA.AI Labs favicon (16 px grid)")


def favicon_master(bg=CHARTREUSE, fg=INK, size=32, glyph_h=22):
    sym = c2_symbol()
    s = glyph_h / sym.h
    x, y = (size - sym.w * s) / 2, (size - glyph_h) / 2
    body = f'<path fill="{bg}" d="{tile_d(size, "shoulder")}"/>'
    body += "".join(d if r is None else f'<path fill="{fg}" d="{d}"/>'
                    for d, r in place(sym, x, y, s))
    return svg_doc(size, size, body, "FA.AI Labs symbol")


def endorsement(version):
    """'A product by FA.AI Labs' line for products such as Profit OS."""
    col = VERSIONS[version]
    lead = text_piece("A PRODUCT BY", 30, 500, 0.12)
    sym, word, lb = c2_symbol(), c2_wordmark(), labs(cap=30, tracking=0.24)
    s = 0.44
    parts = place(lead, 0, 0)
    x = lead.w + 28
    sh = 44
    parts += place(sym, x, (30 - sh) / 2, sh / 100)
    x += sym.w * sh / 100 + 16
    parts += place(word, x, 0, 0.3)
    x += word.w * 0.3 + 12
    parts += place(lb, x, 0)
    x += lb.w
    lead_col = MIST if version == "reversed" else (SLATE if version == "colour" else col["main"])
    body = []
    for d, r in parts:
        if r is None:
            body.append(d)
        else:
            c = lead_col if r == "secondary" and d in (lead.parts[1][0],) else col[r]
            body.append(f'<path fill="{c}" d="{d}"/>')
    top = (30 - sh) / 2
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {n(top)} {n(x)} {n(sh)}" width="{n(x)}" '
            f'height="{n(sh)}" role="img" aria-label="A product by FA.AI Labs">'
            f'<title>A product by FA.AI Labs</title>{"".join(body)}</svg>\n')


def build_kit_extras():
    write(os.path.join(KIT, "favicon", "favicon-16-grid.svg"), favicon_16())
    write(os.path.join(KIT, "favicon", "favicon.svg"), favicon_master())
    write(os.path.join(KIT, "favicon", "symbol-tile-ink.svg"), favicon_master(INK, IVORY, 32, 20))
    for v in ("black", "white", "colour", "reversed"):
        write(os.path.join(KIT, "product-endorsement", f"a-product-by-fa-ai-labs-{v}.svg"), endorsement(v))


def main():
    manifest = {}
    for key, cfg in CONCEPTS.items():
        os.makedirs(os.path.join(OUT, key), exist_ok=True)
        manifest[key] = {"name": cfg["name"], "files": []}
        for layout, label in LAYOUTS.items():
            for version in VERSIONS:
                parts, bbox = build_layout(cfg, layout, version)
                title = f"FA.AI Labs {label} ({version}), concept: {cfg['name']}"
                svg = render_svg(parts, bbox, version, title)
                fn = f"fa-ai-labs-{layout}-{version}.svg"
                with open(os.path.join(OUT, key, fn), "w") as fh:
                    fh.write(svg)
                manifest[key]["files"].append(
                    {"file": f"{key}/{fn}", "layout": layout, "version": version,
                     "preview_bg": PREVIEW_BG[version], "note": VERSION_NOTES[version]})
    with open(os.path.join(OUT, "manifest.json"), "w") as fh:
        json.dump(manifest, fh, indent=2)
    build_kit_extras()
    print("wrote", sum(len(v["files"]) for v in manifest.values()), "logo files")


if __name__ == "__main__":
    main()
