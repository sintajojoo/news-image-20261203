// THE WORLD TODAY — koran satu halaman untuk Kamis, 3 Desember 2026.
//
// Program kecil ini tidak menggambar apa pun: halaman korannya sudah jadi
// sebagai entry.png di sebelah file ini. Tugas program hanyalah memastikan
// berkas itu memang gambar PNG 1024x1024 yang sah, lalu menyalin byte-nya
// apa adanya ke direktori keluaran make.fun.
//
// Seluruh logika memakai pustaka standar Node 22 saja, tanpa jaringan,
// sehingga dua kali jalan selalu menghasilkan byte yang identik.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Tanda tangan resmi setiap berkas PNG: delapan byte pertama.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

const MAX_FILE_BYTES = 1024 * 1024; // 1 MiB
const WANTED_WIDTH = 1024;
const WANTED_HEIGHT = 1024;

function abort(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

// --- Lokasi berkas -------------------------------------------------------
const folderHere = dirname(fileURLToPath(import.meta.url));
const sourceFile = join(folderHere, "entry.png");

const outDirRaw = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outDir = resolve(outDirRaw);

if (resolve(folderHere) === outDir) {
  abort(
    `direktori keluaran ${outDir} sama dengan direktori sumber — penulisan dibatalkan agar entry.png tidak tertimpa`,
  );
}

if (!existsSync(sourceFile)) {
  abort(`entry.png tidak ditemukan di ${folderHere}`);
}

const picture = readFileSync(sourceFile);

// --- Validasi ------------------------------------------------------------
if (picture.length < 8 + 25) {
  abort(
    `entry.png terlalu kecil (${picture.length} byte) untuk sebuah PNG yang sah`,
  );
}

if (!picture.subarray(0, 8).equals(PNG_SIGNATURE)) {
  abort("entry.png bukan PNG: delapan byte pertama tidak cocok dengan magic PNG");
}

if (picture.length > MAX_FILE_BYTES) {
  abort(
    `entry.png berukuran ${picture.length} byte, melebihi batas ${MAX_FILE_BYTES} byte (1 MiB)`,
  );
}

// Chunk pertama adalah IHDR: panjang 13 byte, lalu empat byte nama chunk,
// lalu isinya — lebar di byte 16-19, tinggi di byte 20-23 (big-endian),
// kedalaman bit di byte 24, tipe warna di byte 25.
const firstChunkLength = picture.readUInt32BE(8);
const firstChunkName = picture.subarray(12, 16).toString("ascii");
if (firstChunkLength !== 13 || firstChunkName !== "IHDR") {
  abort(
    `chunk pertama entry.png adalah ${firstChunkName} (${firstChunkLength} byte), harus IHDR 13 byte`,
  );
}

const width = picture.readUInt32BE(16);
const height = picture.readUInt32BE(20);
const bitDepth = picture[24];
const colourType = picture[25];

if (width !== WANTED_WIDTH || height !== WANTED_HEIGHT) {
  abort(
    `dimensi entry.png ${width}x${height}, harus tepat ${WANTED_WIDTH}x${WANTED_HEIGHT}`,
  );
}

if (bitDepth !== 8) {
  abort(`kedalaman bit entry.png adalah ${bitDepth}, harus 8`);
}

if (colourType !== 2 && colourType !== 6) {
  abort(
    `tipe warna entry.png adalah ${colourType}, harus 2 (RGB) atau 6 (RGBA)`,
  );
}

// --- Tulis byte tanpa perubahan ------------------------------------------
mkdirSync(outDir, { recursive: true });
const destination = join(outDir, "entry.png");
writeFileSync(destination, picture);

const digest = createHash("sha256").update(picture).digest("hex");
console.log(`output: ${destination}`);
console.log(`bytes: ${picture.length}`);
console.log(`sha256: ${digest}`);
