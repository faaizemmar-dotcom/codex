// Rasterises symbols at true pixel sizes (16/24/32) and logos at website-header
// size, on light and dark, then shows the pixels enlarged for inspection.
// Usage: node brand/source/size_test.mjs <logos-dir> <out.png> [concept ...]
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
const [,, dir, out, ...only] = process.argv;
const m = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json')));
const concepts = only.length ? only : Object.keys(m);
const svg = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(dir, f)).toString('base64');
const rows = [];
for (const c of concepts) {
  for (const [ver, bg] of [['black', '#F5F3ED'], ['reversed', '#171A18'], ['colour', '#F5F3ED']]) {
    rows.push({ c, name: m[c].name, ver, bg,
      sym: svg(`${c}/fa-ai-labs-symbol-${ver}.svg`),
      hor: svg(`${c}/fa-ai-labs-horizontal-${ver}.svg`) });
  }
}
const html = `<html><body style="margin:0;padding:16px;font:13px Inter, sans-serif;background:#fff">
<div id="root"></div><script>
const rows = ${JSON.stringify(rows)};
const Z = 4;
async function load(src){ const i = new Image(); i.src = src; await i.decode(); return i; }
function cell(img, w, h, bg){ // render at true size, display enlarged
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0,0,w,h);
  const s = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
  x.drawImage(img, (w-dw)/2, (h-dh)/2, dw, dh);
  c.style.width = w*Z+'px'; c.style.height = h*Z+'px'; c.style.imageRendering = 'pixelated';
  c.style.marginRight = '12px'; c.style.verticalAlign = 'bottom'; return c; }
(async () => { const root = document.getElementById('root');
  for (const r of rows) { const d = document.createElement('div'); d.style.margin = '0 0 14px';
    d.innerHTML = '<div style="margin-bottom:4px">'+r.name+' · '+r.ver+' · symbol 16/24/32 px, horizontal at 28 px tall (each shown 4×)</div>';
    const s = await load(r.sym), h = await load(r.hor);
    for (const n of [16,24,32]) d.appendChild(cell(s, n, n, r.bg));
    const hw = Math.round(28 * h.naturalWidth / h.naturalHeight);
    d.appendChild(cell(h, hw, 28, r.bg)); root.appendChild(d); }
  document.body.dataset.done = 1; })();
</script></body></html>`;
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1500, height: 800 } });
await p.setContent(html); await p.waitForSelector('body[data-done]');
await p.screenshot({ path: out, fullPage: true }); await b.close();
