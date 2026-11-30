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

console.log(`wrote ${OUTPUT}: ${out.length} bytes, whole JPEG (SOI + EOI present)`);
