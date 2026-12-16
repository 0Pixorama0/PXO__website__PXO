// One-off generator for the app icons. Run with `node scripts/gen-icons.mjs`
// after editing either source SVG below; not part of the build.
//
// Sources:
// - public/favicon.svg: the square mark. Drives favicon.ico and the "any"
//   app icons, and is itself the tab icon in browsers that take SVG
//   favicons. "PXO" is drawn as shapes, not <text>, so no font is needed.
// - tile: the same letters on a full-bleed gradient, for icons the OS masks
//   into its own shape (Apple touch icon, Android maskable). The letters sit
//   inside the central safe zone so no platform crops them.
// - fullMark: the square mark with some room around it, for logo-512.png
//   (the JSON-LD logo).
import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";

const squareOnly = readFileSync(new URL("../public/favicon.svg", import.meta.url));

const GRAD = `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#5B2BE8"/><stop offset="1" stop-color="#C13BD2"/>
  </linearGradient>`;
const PXO = `<path fill="#fff" fill-rule="evenodd" d="M14 36h12a14 14.5 0 0 1 0 29v21H14zM26 46.5v8h1.5a4 4 0 0 0 0-8z"/>
  <path fill="#fff" d="M44 36h11L74 86H63zM63 36h11L55 86H44z"/>
  <path fill="#fff" fill-rule="evenodd" d="M78 61a15 25 0 1 0 30 0a15 25 0 1 0-30 0zM88.5 61a4.5 14 0 1 0 9 0a4.5 14 0 1 0-9 0z"/>`;

/* Full-bleed tile: letters scaled to ~62% of the tile, centred. */
const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 122 122">
  <defs>${GRAD}</defs>
  <rect width="122" height="122" fill="url(#g)"/>
  <g transform="translate(61 61) scale(0.92) translate(-61 -61)">${PXO}</g>
</svg>`;

/* The square mark on its own, with room around it, for logo-512.png (the
   JSON-LD logo). It already spells PXO, so the logo's ring is left off. */
const fullMark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 150 150">
  <defs>${GRAD}</defs>
  <rect width="122" height="122" rx="30" fill="url(#g)"/>
  ${PXO}
</svg>`;

async function png(svg, size, out) {
  const buf = await sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toBuffer();
  writeFileSync(new URL(`../public/${out}`, import.meta.url), buf);
  return buf;
}

function buildIco(frames) {
  // Minimal PNG-in-ICO container: ICONDIR + one ICONDIRENTRY per frame + raw PNG bytes.
  const count = frames.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  let offset = 6 + count * 16;
  const entries = [];
  const datas = [];
  for (const { size, buf } of frames) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buf.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += buf.length;
    entries.push(entry);
    datas.push(buf);
  }
  return Buffer.concat([header, ...entries, ...datas]);
}

const [p16, p32, p48] = await Promise.all([
  sharp(squareOnly, { density: 384 }).resize(16, 16).png().toBuffer(),
  sharp(squareOnly, { density: 384 }).resize(32, 32).png().toBuffer(),
  sharp(squareOnly, { density: 384 }).resize(48, 48).png().toBuffer(),
]);

await Promise.all([
  png(squareOnly, 192, "icon-192.png"),
  png(squareOnly, 512, "icon-512.png"),
  png(tile, 512, "icon-maskable-512.png"),
  png(tile, 180, "apple-icon.png"),
  png(fullMark, 512, "logo-512.png"),
]);

writeFileSync(
  new URL("../public/favicon.ico", import.meta.url),
  buildIco([
    { size: 16, buf: p16 },
    { size: 32, buf: p32 },
    { size: 48, buf: p48 },
  ]),
);

console.log("Icons regenerated.");
