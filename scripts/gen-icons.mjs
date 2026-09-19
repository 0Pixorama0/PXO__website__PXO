// One-off generator for the app icons. Run with `node scripts/gen-icons.mjs`
// after editing either source SVG below; not part of the build.
//
// Two sources, two contexts:
// - public/favicon.svg (square only) drives favicon.ico and is itself the
//   tab icon in browsers that support SVG favicons. At that tiny display
//   size the ring reads as noise, not a shape, so it's dropped here.
// - fullMark (square + ring, matches Logo.tsx's LogoMark) drives the
//   larger-format icons — PWA/home-screen icons and the JSON-LD logo —
//   where there's room to show the whole mark.
import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";

const squareOnly = readFileSync(new URL("../public/favicon.svg", import.meta.url));

const fullMark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 204 204">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#5B2BE8"/><stop offset="1" stop-color="#C13BD2"/>
  </linearGradient></defs>
  <g transform="translate(0,41)">
    <rect width="122" height="122" rx="30" fill="url(#g)"/>
    <text x="61" y="82" text-anchor="middle" fill="#fff" font-size="57" font-weight="800"
          letter-spacing="-2.5" font-family="Manrope, Arial, sans-serif">PX</text>
    <circle cx="163" cy="61" r="27.5" stroke="#6248E8" stroke-width="13" fill="none"/>
  </g>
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

const [p16, p32, p48, p512] = await Promise.all([
  sharp(squareOnly, { density: 384 }).resize(16, 16).png().toBuffer(),
  sharp(squareOnly, { density: 384 }).resize(32, 32).png().toBuffer(),
  sharp(squareOnly, { density: 384 }).resize(48, 48).png().toBuffer(),
  png(fullMark, 512, "icon-512.png"),
]);

await Promise.all([
  png(fullMark, 192, "icon-192.png"),
  png(fullMark, 180, "apple-icon.png"),
]);

writeFileSync(
  new URL("../public/favicon.ico", import.meta.url),
  buildIco([
    { size: 16, buf: p16 },
    { size: 32, buf: p32 },
    { size: 48, buf: p48 },
  ]),
);

// logo-512.png (used in JSON-LD) mirrors icon-512.png.
writeFileSync(new URL("../public/logo-512.png", import.meta.url), p512);

console.log("Icons regenerated.");
