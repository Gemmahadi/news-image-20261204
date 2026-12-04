// The World in One Page — Friday, 4 December 2026.
//
// This program writes the finished front-page image to /output/entry.png.
// The image itself lives in this repository as entry.png, right next to
// this file, and is copied byte for byte, so every run produces exactly
// the same output. There is no network access, no randomness and no use
// of the clock anywhere in this program.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = join("/output", "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png was not found next to main.ts: " + source);
}

mkdirSync("/output", { recursive: true });
copyFileSync(source, target);

const writtenBytes = statSync(target).size;
const expectedBytes = statSync(source).size;
if (writtenBytes !== expectedBytes) {
  throw new Error(
    "entry.png copy is incomplete: wrote " + writtenBytes + " bytes to " + target +
    " but the source " + source + " has " + expectedBytes + " bytes",
  );
}

console.log("wrote " + target);
