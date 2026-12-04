// main.ts — news-image-20261203 entry v1 (draft):
// "The World Today", Thursday 3 December 2026 (37 stories, 7 regions,
// 13 featured, world map, UTC timeline, numbers strip, DATE CHECK audit).
// Compiled after the day ended in UTC, Friday 4 December ~13:00 UTC.
// v2 (revised Friday evening): dates re-verified story by story against
// primary sources; 9 stories replaced or added, UTC strip and NUMBERS
// rebuilt, DATE CHECK expanded to 12 items.
//
// The front page is pre-rendered (frontpage.html -> entry.png, drawn in
// code with headless Chromium during the build). This program only
// validates the image and copies it to the grader output, byte for byte,
// with no network and no other input. It is deterministic: two runs
// write identical bytes.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoDir = dirname(fileURLToPath(import.meta.url));
const src = join(repoDir, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Safety: never write into the repo itself (that would overwrite the
// source entry.png with a copy of itself and hide a real failure).
if (resolve(outDir) === resolve(repoDir)) {
  throw new Error('MAKEFUN_OUTPUT_DIR must not be the repo directory');
}
const out = join(outDir, 'entry.png');

// --- validate the source PNG before writing anything ---
const buf = readFileSync(src);

// PNG magic: 89 50 4E 47 0D 0A 1A 0A
const MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (buf.length < 33 || !buf.subarray(0, 8).equals(MAGIC)) {
  throw new Error('entry.png: bad PNG magic');
}

// Size limit: at most 1 MiB.
if (buf.length > 1024 * 1024) {
  throw new Error(`entry.png: ${buf.length} bytes exceeds the 1 MiB limit`);
}

// IHDR: width 1024, height 1024, bit depth 8, colour type 2 or 6.
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
const bitDepth = buf[24];
const colourType = buf[25];
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png: dimensions ${width}x${height}, expected 1024x1024`);
}
if (bitDepth !== 8 || (colourType !== 2 && colourType !== 6)) {
  throw new Error(`entry.png: bit depth ${bitDepth}, colour type ${colourType}`);
}

// Chunk chain: walk every chunk to the IEND trailer.
let off = 8;
let sawIEND = false;
while (off + 12 <= buf.length) {
  const len = buf.readUInt32BE(off);
  const type = buf.toString('ascii', off + 4, off + 8);
  if (len > buf.length) throw new Error(`entry.png: chunk ${type} overruns file`);
  off += 12 + len;
  if (type === 'IEND') {
    sawIEND = true;
    break;
  }
}
if (!sawIEND || off !== buf.length) {
  throw new Error('entry.png: no clean IEND trailer');
}

// --- write the byte-identical copy ---
mkdirSync(outDir, { recursive: true });
writeFileSync(out, buf);

// --- prove the copy is byte-identical ---
const back = readFileSync(out);
if (!back.equals(buf)) {
  throw new Error('entry.png: output differs from source');
}
const sha = createHash('sha256').update(buf).digest('hex');
console.log(`wrote ${out} (${buf.length} bytes, sha256 ${sha})`);
