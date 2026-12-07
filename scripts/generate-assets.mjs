/**
 * Builds the Marinios IPTV brand files and blog illustrations.
 *   npm run assets
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);
const C = { main: '#0e5a78', accent: '#b8400a', text: '#14263d', line: '#c9d6e0', bg: '#f6f8fa' };
const FONT = 'Segoe UI, Arial, sans-serif';

const markInner = `
  <rect width="64" height="64" rx="14" fill="${C.main}"/>
  <path d="M24 15l22 13-22 13z" fill="#fff"/>
  <path d="M10 51c5-6 9-6 14 0s9 6 14 0 9-6 16 0" fill="none" stroke="#ff9d5c" stroke-width="4.5" stroke-linecap="round"/>`;
const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner}</svg>`;
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="64" viewBox="0 0 250 64">
  <g>${markInner}</g>
  <text x="76" y="42" font-family="${FONT}" font-size="29" font-weight="700" fill="${C.text}">Marinios</text>
  <rect x="190" y="19" width="52" height="28" rx="6" fill="${C.accent}"/>
  <text x="216" y="39" text-anchor="middle" font-family="${FONT}" font-size="17" font-weight="700" fill="#fff">IPTV</text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.bg}"/>
  <rect x="0" y="0" width="1200" height="14" fill="${C.main}"/>
  <g transform="translate(90 90) scale(2.2)">${markInner}</g>
  <text x="90" y="320" font-family="${FONT}" font-size="86" font-weight="700" fill="${C.text}">Marinios IPTV</text>
  <text x="90" y="395" font-family="${FONT}" font-size="38" fill="${C.main}">The best IPTV subscription in 4K</text>
  <text x="90" y="470" font-family="${FONT}" font-size="30" fill="#33475f">50,000+ live channels  ·  200,000+ movies &amp; series</text>
  <text x="90" y="520" font-family="${FONT}" font-size="30" fill="#33475f">Free trial  ·  24/7 support  ·  USA, Canada &amp; Europe</text>
  <rect x="90" y="560" width="190" height="8" rx="4" fill="${C.accent}"/>
</svg>`;

await mkdir(out('public', 'brand'), { recursive: true });
await mkdir(out('public', 'og'), { recursive: true });
await mkdir(out('public', 'images', 'blog'), { recursive: true });
await writeFile(out('public', 'brand', 'marinios-mark.svg'), markSvg());
await writeFile(out('public', 'brand', 'marinios-logo.svg'), logoSvg);
await writeFile(out('src', 'app', 'icon.svg'), markSvg());
const png = (size) => sharp(Buffer.from(markSvg(size)), { density: 300 }).resize(size, size).png().toBuffer();
await sharp(await png(180)).toFile(out('src', 'app', 'apple-icon.png'));
await sharp(await png(192)).toFile(out('public', 'brand', 'marinios-icon-192.png'));
await sharp(await png(512)).toFile(out('public', 'brand', 'marinios-icon-512.png'));
await writeFile(out('src', 'app', 'favicon.ico'), pngToIco([{ size: 32, buf: await png(32) }, { size: 48, buf: await png(48) }]));
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(out('public', 'og', 'marinios-share.png'));

const frame = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800" font-family="${FONT}"><rect width="1200" height="800" fill="${C.bg}"/>${inner}</svg>`;
const T = (x, y, s, size, fill = C.text, w = 400, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;

const planCard = (x, label, price, per, star) => `
  <rect x="${x}" y="190" width="300" height="420" rx="16" fill="#fff" stroke="${star ? C.main : C.line}" stroke-width="${star ? 5 : 2}"/>
  <rect x="${x}" y="190" width="300" height="110" rx="16" fill="${star ? C.main : '#eef2f6'}"/>
  <rect x="${x}" y="260" width="300" height="40" fill="${star ? C.main : '#eef2f6'}"/>
  ${T(x + 150, 245, label, 38, star ? '#fff' : C.text, 700, 'middle')}
  ${T(x + 150, 400, price, 66, C.text, 700, 'middle')}
  ${T(x + 150, 445, per, 26, '#566a82', 400, 'middle')}
  ${[0, 1, 2].map((i) => `<circle cx="${x + 50}" cy="${505 + i * 36}" r="8" fill="${C.main}"/><rect x="${x + 72}" y="${498 + i * 36}" width="${150 - i * 20}" height="12" rx="6" fill="${C.line}"/>`).join('')}`;
const coverPlan = frame(`${T(600, 110, 'Pick the plan that fits your home', 46, C.text, 700, 'middle')}${T(600, 155, '3, 6 or 12 months, 1 to 3 screens', 28, '#566a82', 400, 'middle')}${planCard(130, '3 months', '$35', '$11.67 a month', false)}${planCard(450, '6 months', '$49.99', '$8.33 a month', false)}${planCard(770, '12 months', '$69.99', '$5.83 a month', true)}`);

const bars = [['3 months', 11.67, C.line], ['6 months', 8.33, '#7fb0c4'], ['12 months', 5.83, C.main]];
const figCost = frame(`${T(600, 100, 'Cost per month, one screen', 44, C.text, 700, 'middle')}${bars.map(([l, v, c], i) => {
  const h = v * 36; const x = 220 + i * 290;
  return `<rect x="${x}" y="${650 - h}" width="200" height="${h}" rx="10" fill="${c}"/>${T(x + 100, 640 - h, `$${v.toFixed(2)}`, 40, C.text, 700, 'middle')}${T(x + 100, 700, l, 30, '#33475f', 500, 'middle')}`;
}).join('')}<line x1="150" y1="652" x2="1050" y2="652" stroke="${C.line}" stroke-width="3"/>`);

const coverBuffer = frame(`
  <rect x="120" y="140" width="460" height="300" rx="14" fill="#fff" stroke="${C.main}" stroke-width="6"/>
  <rect x="150" y="170" width="400" height="240" rx="6" fill="#dbe9f0"/>
  <path d="M310 240l90 50-90 50z" fill="${C.main}"/>
  <rect x="300" y="440" width="120" height="30" fill="${C.line}"/><rect x="250" y="470" width="220" height="14" rx="7" fill="${C.line}"/>
  <rect x="720" y="400" width="360" height="90" rx="14" fill="#fff" stroke="${C.line}" stroke-width="4"/>
  <circle cx="770" cy="445" r="10" fill="#2e9e5b"/><circle cx="810" cy="445" r="10" fill="#2e9e5b"/><circle cx="850" cy="445" r="10" fill="${C.accent}"/>
  <path d="M900 400V330M960 400V300" stroke="${C.main}" stroke-width="10" stroke-linecap="round"/>
  <path d="M760 280c60-60 180-60 240 0M790 315c40-38 130-38 170 0" fill="none" stroke="${C.accent}" stroke-width="10" stroke-linecap="round"/>
  <path d="M580 330 H640 Q660 330 660 350 V430 Q660 445 680 445 H720" fill="none" stroke="${C.main}" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>
  ${T(600, 620, 'Fixing IPTV buffering, step by step', 46, C.text, 700, 'middle')}${T(600, 670, 'Router, cable, player and plan', 28, '#566a82', 400, 'middle')}`);

const speed = [['SD stream', 4, C.line], ['Full HD stream', 10, '#7fb0c4'], ['4K stream', 25, C.main]];
const figBandwidth = frame(`${T(600, 100, 'Rule of thumb: Mbps per screen', 44, C.text, 700, 'middle')}${speed.map(([l, v, c], i) => `
  ${T(80, 250 + i * 150, l, 32, '#33475f', 500)}
  <rect x="350" y="${205 + i * 150}" width="${v * 32}" height="64" rx="10" fill="${c}"/>${T(350 + v * 32 + 20, 252 + i * 150, `${v}+ Mbps`, 36, C.text, 700)}`).join('')}${T(600, 720, 'Multiply by the number of screens watching at once', 28, '#566a82', 400, 'middle')}`);

for (const [name, svg] of [['mr-cover-choose-plan', coverPlan], ['mr-fig-monthly-cost', figCost], ['mr-cover-fix-buffering', coverBuffer], ['mr-fig-bandwidth', figBandwidth]]) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(2400, 1600).webp({ quality: 92 }).toFile(out('public', 'images', 'blog', `${name}.webp`));
}
console.log('assets done');
