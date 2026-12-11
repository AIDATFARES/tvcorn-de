/**
 * Builds the TVCorn brand files (run with: npm run assets).
 * Mark: a gold tile with a dark T and a red play triangle (German flag colours).
 */
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (...p) => path.join(root, ...p);

const C = { ink: '#121212', panel: '#1e1e1e', panel2: '#262626', gold: '#ffce00', red: '#dd0000', text: '#f4f1ea', muted: '#a9a59b' };
const FONT = 'Arial, Helvetica, sans-serif';

const markInner = () => `
  <rect width="64" height="64" rx="10" fill="${C.gold}"/>
  <path d="M13 15h38v9H37.5v26h-11V24H13z" fill="${C.ink}"/>
  <path d="M40 33l10 6-10 6z" fill="${C.red}"/>`;

const markSvg = (size = 64) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">${markInner()}</svg>`;

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="64" viewBox="0 0 220 64">
  <g>${markInner()}</g>
  <text x="76" y="44" font-family="${FONT}" font-size="32" font-weight="700" fill="${C.text}">TV<tspan fill="${C.gold}">Corn</tspan></text>
</svg>`;

function pngToIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

const esc = (t) => t.replace(/&/g, '&amp;');

function coverSvg(w, h, kicker, lines) {
  const tspans = lines.map((l, i) => `<tspan x="70" dy="${i === 0 ? 0 : 70}">${esc(l)}</tspan>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${C.ink}"/>
  <rect x="${w - 330}" y="0" width="330" height="${h}" fill="${C.panel}"/>
  <rect x="${w - 330}" y="0" width="12" height="${h}" fill="${C.red}"/>
  <path d="M${w - 230} ${h / 2 - 70}l130 70-130 70z" fill="${C.gold}"/>
  <rect x="70" y="${h / 2 - 160}" width="64" height="8" fill="${C.gold}"/>
  <text x="70" y="${h / 2 - 105}" font-family="${FONT}" font-size="26" font-weight="700" fill="${C.gold}" letter-spacing="2">${esc(kicker)}</text>
  <text x="70" y="${h / 2 - 20}" font-family="${FONT}" font-size="62" font-weight="700" fill="${C.text}">${tspans}</text>
  <text x="70" y="${h - 60}" font-family="${FONT}" font-size="28" font-weight="700" fill="${C.muted}">TVCorn</text>
</svg>`;
}

function figureSvg(title, rows) {
  const w = 1200, h = 140 + rows.length * 92;
  const items = rows.map((r, i) => {
    const y = 120 + i * 92;
    return `<rect x="60" y="${y}" width="1080" height="72" rx="8" fill="${C.panel2}"/>
    <rect x="60" y="${y}" width="10" height="72" fill="${C.gold}"/>
    <text x="96" y="${y + 33}" font-family="${FONT}" font-size="25" font-weight="700" fill="${C.text}">${esc(r[0])}</text>
    <text x="96" y="${y + 58}" font-family="${FONT}" font-size="20" fill="${C.muted}">${esc(r[1])}</text>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" rx="12" fill="${C.ink}"/>
  <text x="60" y="70" font-family="${FONT}" font-size="32" font-weight="700" fill="${C.gold}">${esc(title)}</text>
  ${items}
</svg>`;
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

async function main() {
  await mkdir(out('public/brand'), { recursive: true });
  await mkdir(out('public/og'), { recursive: true });
  await mkdir(out('public/images/blog'), { recursive: true });

  await writeFile(out('public/brand/tvcorn-mark.svg'), markSvg());
  await writeFile(out('public/brand/tvcorn-logo.svg'), logoSvg);
  await writeFile(out('src/app/icon.svg'), markSvg());
  await writeFile(out('src/app/apple-icon.png'), await png(markSvg(), 180));
  await writeFile(out('public/brand/tvcorn-icon-192.png'), await png(markSvg(), 192));
  await writeFile(out('public/brand/tvcorn-icon-512.png'), await png(markSvg(), 512));
  await writeFile(out('src/app/favicon.ico'), pngToIco([{ size: 32, buf: await png(markSvg(), 32) }, { size: 48, buf: await png(markSvg(), 48) }]));

  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${C.ink}"/>
    <rect x="0" y="0" width="1200" height="14" fill="${C.gold}"/><rect x="0" y="14" width="1200" height="6" fill="${C.red}"/>
    <rect x="860" y="20" width="340" height="610" fill="${C.panel}"/>
    <path d="M950 255l150 80-150 80z" fill="${C.gold}"/>
    <g transform="translate(80 90) scale(1.6)">${markInner()}</g>
    <text x="80" y="300" font-family="${FONT}" font-size="92" font-weight="700" fill="${C.text}">TV<tspan fill="${C.gold}">Corn</tspan></text>
    <text x="80" y="372" font-family="${FONT}" font-size="40" font-weight="700" fill="${C.gold}">IPTV Abo für Deutschland</text>
    <text x="80" y="440" font-family="${FONT}" font-size="30" fill="${C.muted}">50.000+ Sender · 200.000+ VOD · 4K · Gratis-Test</text>
    <rect x="80" y="490" width="210" height="52" rx="6" fill="${C.gold}"/>
    <text x="185" y="525" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="700" fill="${C.ink}">tvcorn.de</text>
  </svg>`;
  await sharp(Buffer.from(og)).png().toFile(out('public/og/tvcorn-share.png'));

  const webp = (svg, file) => sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(out('public/images/blog', file));
  await webp(coverSvg(1200, 800, 'RATGEBER IPTV ABO', ['Das richtige', 'IPTV Abo finden']), 'tc-cover-abo-waehlen.webp');
  await webp(coverSvg(1200, 800, 'RATGEBER STÖRUNGEN', ['IPTV ruckelt?', 'So beheben Sie es']), 'tc-cover-ruckeln.webp');
  await webp(figureSvg('Bildschirme und wer sie nutzt', [
    ['1 Bildschirm', 'Eine Person, ein Fernseher oder ein Handy zur selben Zeit'],
    ['2 Bildschirme', 'Ein Paar oder zwei Zimmer, 10 % günstiger als zwei Einzelabos'],
    ['3 Bildschirme', 'Ein ganzer Haushalt: Wohnzimmer, Schlafzimmer und ein Tablet'],
  ]), 'tc-abbildung-bildschirme.webp');
  await webp(figureSvg('Woher das Ruckeln kommt', [
    ['1. Die Leitung', 'Tempo bricht abends ein oder das WLAN ist zu weit weg'],
    ['2. Das Gerät', 'Ein voller Stick, eine alte Box oder eine App, die neu starten muss'],
    ['3. Der Stream', 'Ein einzelner Sender mit Störung, den ein Neustart nicht behebt'],
  ]), 'tc-abbildung-ruckeln.webp');
  console.log('assets done');
}
main();
