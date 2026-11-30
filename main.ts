// Cutest Dog Picture Showdown — entry program (Node 22, built-ins only).
// Reads the AI-generated dog picture from assets/ and writes its bytes
// verbatim to /output/entry.png, then verifies the output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const INPUT = join(repoRoot, "assets", "media-generation-dog-0-03ec686d-619a-4d0b-b0f3-c060fa992e6f.jpg");
const OUTPUT = "/output/entry.png";

const bytes = readFileSync(INPUT);
if (bytes.length === 0) {
  throw new Error(`input image is empty: ${INPUT}`);
}
if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
  throw new Error("input image is not a JPEG (missing SOI marker 0xFFD8)");
}
if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
  throw new Error("input image is not a whole JPEG (missing EOI marker 0xFFD9)");
}

// Parse the JPEG header (SOF marker) and return the pixel dimensions.
function readJpegDimensions(buf: Buffer): { width: number; height: number } {
  // Skip SOI (0xFFD8), then walk the marker segments.
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      throw new Error(`malformed JPEG header at offset ${i}: expected marker 0xFF`);
    }
    const marker = buf[i + 1];
    // Standalone markers have no length field.
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      i += 2;
      continue;
    }
    const segLen = buf.readUInt16BE(i + 2);
    if (segLen < 2 || i + 2 + segLen > buf.length) {
      throw new Error(`malformed JPEG segment at offset ${i}: bad length ${segLen}`);
    }
    // SOF0 (0xC0), SOF1 (0xC1), SOF2 (0xC2): precision byte, then height (2), width (2).
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      const height = buf.readUInt16BE(i + 5);
      const width = buf.readUInt16BE(i + 7);
      return { width, height };
    }
    // Skip to the next segment (0xFF + marker + length bytes).
    i += 2 + segLen;
  }
  throw new Error("no SOF marker found in JPEG header");
}

const MAX_BYTES = 1_048_576;
const MAX_DIMENSION = 1024;

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT, bytes);

// Read the output back and verify it byte-for-byte.
const out = readFileSync(OUTPUT);
if (out.length !== bytes.length) {
  throw new Error(`output length mismatch: wrote ${bytes.length} bytes, read back ${out.length}`);
}
if (!out.equals(bytes)) {
  throw new Error("output bytes differ from input bytes");
}
if (out[0] !== 0xff || out[1] !== 0xd8 || out[out.length - 2] !== 0xff || out[out.length - 1] !== 0xd9) {
  throw new Error("output is not a whole JPEG (SOI/EOI markers missing)");
}

// Gate checks: size cap and pixel dimensions (from the JPEG SOF marker).
if (out.length > MAX_BYTES) {
  throw new Error(`output exceeds the 1 MiB gate: ${out.length} bytes > ${MAX_BYTES}`);
}
const { width, height } = readJpegDimensions(out);
if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
  throw new Error(`output dimensions exceed the 1024x1024 gate: ${width}x${height}`);
}

console.log(`wrote ${OUTPUT}: ${out.length} bytes, ${width}x${height}, whole JPEG (SOI + EOI present)`);
