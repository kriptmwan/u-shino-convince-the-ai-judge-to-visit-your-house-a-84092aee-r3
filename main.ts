// A Letter from the Armchair — make.fun entry program.
//
// Writes the invitation image to /output/entry.png so the house judge can
// compare it against the other entries. The image itself is a finished
// asset (assets/entry.jpg); this program only delivers it, intact, to the
// output path the harness grades. Node standard library only: no network,
// no secrets, no dependencies.
//
// SPDX-License-Identifier: MIT

import { createHash } from "node:crypto";
import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const GATE_MAX_BYTES = 1_048_576; // the gate refuses anything larger
const JPEG_SOI = Buffer.from([0xff, 0xd8, 0xff]);

function sha256Hex(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function die(message) {
  console.error(`entry: ${message}`);
  process.exit(1);
}

async function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const assetPath = join(here, "assets", "entry.jpg");
  const outputDir = "/output";
  const outputPath = join(outputDir, "entry.png");

  let asset;
  try {
    asset = await readFile(assetPath);
  } catch {
    die(`cannot read invitation asset at ${assetPath}`);
  }

  // Pre-flight: the asset must be a whole JPEG inside the gate's size cap.
  if (!asset.subarray(0, 3).equals(JPEG_SOI)) {
    die("invitation asset is not a JPEG (missing SOI marker)");
  }
  if (asset.length > GATE_MAX_BYTES) {
    die(
      `invitation asset is ${asset.length} bytes, over the gate cap of ${GATE_MAX_BYTES}`,
    );
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, asset);

  // Verify the delivery: read the file back and compare it byte for byte
  // with the asset, by length and by sha256, and confirm the JPEG is whole
  // by checking its End-Of-Image marker is the last two bytes. A mismatch
  // or a truncated file is a hard failure, never a silent partial write.
  const written = await readFile(outputPath);
  const writtenStat = await stat(outputPath);
  const assetHash = sha256Hex(asset);
  const writtenHash = sha256Hex(written);

  if (written.length !== asset.length || writtenHash !== assetHash) {
    die(
      `verification failed: wrote ${written.length} bytes sha256 ${writtenHash}, ` +
        `expected ${asset.length} bytes sha256 ${assetHash}`,
    );
  }
  const eoi = Buffer.from([0xff, 0xd9]);
  if (!written.subarray(-2).equals(eoi)) {
    die("verification failed: written file is missing the JPEG End-Of-Image marker");
  }

  console.log(
    `wrote ${outputPath} (${writtenStat.size} bytes, sha256 ${writtenHash.slice(0, 16)}…)`,
  );
}

main().catch((error) => die(error.message ?? String(error)));
