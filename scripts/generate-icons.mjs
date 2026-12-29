/**
 * Generates the PNG brand icons (favicon fallback, Apple touch icon and the
 * web app manifest icons) from the same mark used in favicon.svg: a crimson
 * diamond on the obsidian background.
 *
 * No image library is used, so this adds no dependency. Run it only when the
 * mark changes:
 *
 *   node scripts/generate-icons.mjs
 */
import { deflateSync } from "node:zlib";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const BG = [0x0a, 0x09, 0x0b];
const CRIMSON = [0xf4, 0x3f, 0x5e];
const ROSE = [0xfb, 0x71, 0x85];

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

/** Straight RGBA PNG encoder. */
function encodePng(width, height, rgba) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0; // filter: none
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // colour type RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

/** Diamond mark, the same shape as favicon.svg. */
function icon(size) {
  const rgba = Buffer.alloc(size * size * 4);
  const radius = size * 0.22;
  const cx = size / 2;
  const diamond = size * 0.31; // half diagonal
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      // Rounded square coverage, anti-aliased at the corners.
      const dx = Math.max(radius - px, px - (size - radius), 0);
      const dy = Math.max(radius - py, py - (size - radius), 0);
      const corner = Math.hypot(dx, dy);
      const bgA = Math.min(1, Math.max(0, radius - corner + 0.5));
      // Diamond distance (|x| + |y| <= r), anti-aliased.
      const d = Math.abs(px - cx) + Math.abs(py - size * 0.47);
      const markA = Math.min(1, Math.max(0, diamond - d + 0.5));
      const gradient = (py - (size * 0.47 - diamond)) / (diamond * 2);
      const mark = mix(ROSE, CRIMSON, Math.min(1, Math.max(0, gradient)));
      const base = mix(BG, mark, markA);
      const i = (y * size + x) * 4;
      rgba[i] = base[0];
      rgba[i + 1] = base[1];
      rgba[i + 2] = base[2];
      rgba[i + 3] = Math.round(255 * Math.max(bgA, markA));
    }
  }
  return encodePng(size, size, rgba);
}

const out = (path) => resolve(import.meta.dirname, "..", path);
for (const [file, size] of [
  ["public/apple-touch-icon.png", 180],
  ["public/icon-192.png", 192],
  ["public/icon-512.png", 512],
]) {
  mkdirSync(dirname(out(file)), { recursive: true });
  writeFileSync(out(file), icon(size));
  console.log("wrote", file, size + "px");
}
