// Exports PNG and PDF files for the FA.AI Labs brand kit with headless Chromium.
// Run from brand/:  node source/export.mjs   (after python3 source/build_logos.py)
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PRIMARY = 'concept-2-shoulder';
const r = (...p) => path.join(ROOT, ...p);
const mkdir = f => fs.mkdirSync(path.dirname(f), { recursive: true });
const url = f => 'file://' + f;

const browser = await chromium.launch();

async function svgToPng(svgFile, out, { width, height, bg = 'transparent' }) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.setContent(`<html><body style="margin:0;background:${bg}">
    <img src="${url(svgFile)}" style="display:block;width:${width}px;height:${height}px;object-fit:contain"></body></html>`);
  await page.waitForFunction(() => [...document.images].every(i => i.complete));
  mkdir(out);
  await page.screenshot({ path: out, omitBackground: bg === 'transparent', clip: { x: 0, y: 0, width, height } });
  await page.close();
}

function svgSize(file) {
  const m = fs.readFileSync(file, 'utf8').match(/viewBox="([-\d.]+) ([-\d.]+) ([\d.]+) ([\d.]+)"/);
  return { w: +m[3], h: +m[4] };
}

// 1. Primary logo: copy SVG masters and export transparent PNGs.
const logoDir = r('logos', PRIMARY);
const targetW = { horizontal: 2400, stacked: 1600, wordmark: 1600, symbol: 1024 };
for (const f of fs.readdirSync(logoDir).filter(f => f.endsWith('.svg'))) {
  const layout = f.split('-')[3];
  fs.mkdirSync(r('kit/logo/svg'), { recursive: true });
  fs.copyFileSync(path.join(logoDir, f), r('kit/logo/svg', f));
  const { w, h } = svgSize(path.join(logoDir, f));
  for (const [suffix, scale] of [['', 1], ['-small', 0.25]]) {
    const W = Math.round(targetW[layout] * scale), H = Math.round(W * h / w);
    await svgToPng(path.join(logoDir, f), r('kit/logo/png', f.replace('.svg', `${suffix}.png`)), { width: W, height: H });
  }
}
// 1b. Email-ready logo at 2x of 168px wide.
await svgToPng(path.join(logoDir, 'fa-ai-labs-horizontal-black.svg'), r('kit/email/fa-ai-labs-horizontal-black@2x.png'),
  { width: 336, height: Math.round(336 * svgSize(path.join(logoDir, 'fa-ai-labs-horizontal-black.svg')).h / svgSize(path.join(logoDir, 'fa-ai-labs-horizontal-black.svg')).w), bg: '#FFFFFF' });

// 2. Favicons and app icons.
const fav = r('kit/favicon');
await svgToPng(path.join(fav, 'favicon-16-grid.svg'), path.join(fav, 'favicon-16.png'), { width: 16, height: 16 });
for (const s of [32, 48]) await svgToPng(path.join(fav, 'favicon.svg'), path.join(fav, `favicon-${s}.png`), { width: s, height: s });
// Full-bleed squares for platforms that apply their own mask (iOS, Android maskable).
const bleed = (s, glyph) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${s} ${s}"><rect width="${s}" height="${s}" fill="#D5F36B"/>
  <image href="${url(path.join(logoDir, 'fa-ai-labs-symbol-black.svg'))}" x="${(s - glyph * 0.84) / 2}" y="${(s - glyph) / 2}" width="${glyph * 0.84}" height="${glyph}"/></svg>`;
for (const [name, s, g] of [['apple-touch-icon', 180, 96], ['icon-192', 192, 96], ['icon-512', 512, 256]]) {
  const tmp = path.join(fav, `.${name}.svg`); fs.writeFileSync(tmp, bleed(s, g));
  await svgToPng(tmp, path.join(fav, `${name}.png`), { width: s, height: s }); fs.rmSync(tmp);
}
// favicon.ico containing the 16, 32 and 48 px PNGs.
{
  const imgs = [16, 32, 48].map(s => ({ s, d: fs.readFileSync(path.join(fav, `favicon-${s}.png`)) }));
  const head = Buffer.alloc(6 + 16 * imgs.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4);
  let off = head.length;
  imgs.forEach(({ s, d }, i) => {
    const o = 6 + 16 * i;
    head.writeUInt8(s, o); head.writeUInt8(s, o + 1); head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(d.length, o + 8); head.writeUInt32LE(off, o + 12); off += d.length;
  });
  fs.writeFileSync(path.join(fav, 'favicon.ico'), Buffer.concat([head, ...imgs.map(i => i.d)]));
}

// 3. Templates: PNG per [data-export] element; PDFs for print documents.
async function exportBoards(html, scale = 1) {
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: scale });
  await page.goto(url(r('kit/templates', html)));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every(i => i.complete));
  for (const el of await page.$$('[data-export]')) {
    const name = await el.getAttribute('data-export');
    const out = r('kit', name + '.png'); mkdir(out);
    await el.screenshot({ path: out });
  }
  await page.close();
}
async function exportPdf(html, out) {
  const page = await browser.newPage();
  await page.goto(url(r('kit/templates', html)));
  await page.evaluate(() => document.fonts.ready);
  mkdir(r('kit', out));
  await page.pdf({ path: r('kit', out), preferCSSPageSize: true, printBackground: true });
  await page.close();
}
await exportBoards('social.html', 1);
await exportBoards('website.html', 2);
await exportBoards('presentation-cover.html', 1);
await exportBoards('email-signature.html', 2);
for (const f of ['business-card.html', 'letterhead.html', 'invoice.html']) await exportBoards(f, 3);
await exportPdf('business-card.html', 'stationery/business-card-print.pdf');
await exportPdf('letterhead.html', 'stationery/letterhead.pdf');
await exportPdf('invoice.html', 'stationery/invoice.pdf');
await exportPdf('presentation-cover.html', 'presentation/presentation-covers.pdf');

// 4. Brand guidelines PDF (if present).
if (fs.existsSync(r('guidelines/index.html'))) {
  const page = await browser.newPage({ viewport: { width: 1123, height: 794 } });
  await page.goto(url(r('guidelines/index.html')));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => [...document.images].every(i => i.complete));
  await page.pdf({ path: r('guidelines/FA.AI-Labs-Brand-Guidelines.pdf'), preferCSSPageSize: true, printBackground: true });
  await page.close();
}
await browser.close();
console.log('export complete');
