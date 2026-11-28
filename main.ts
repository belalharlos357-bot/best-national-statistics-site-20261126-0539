// Japan in Figures — hand-in program (Node 22, standard library only).
//
// Reads the site from app/ and screenshots/ beside this file, copies them to
// the output directory, and writes /output/dossier.json with the vendored
// make.fun library (vendor/makefun-frontend.ts, unchanged). The scorer
// rebuilds the dossier with its own copy of that library and compares the
// two byte for byte, so this program never edits the dossier itself.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The program refuses to write a bad hand-in: it checks the screenshot
// count and sizes and the output caps before it writes dossier.json, and
// reports what it did on stdout.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits (competition RULES.txt): 3–4 screenshots, each at most
// 256 KiB; app/ at most 993 entries and 16 MiB; /output at most
// 1000 entries and 64 MiB.
const SHOT_MIN = 3;
const SHOT_MAX = 4;
const SHOT_MAX_BYTES = 262144;
const APP_MAX_FILES = 993;
const APP_MAX_BYTES = 16777216;
const OUT_MAX_ENTRIES = 1000;
const OUT_MAX_BYTES = 67108864;

function fail(message) {
  console.error(`hand-in refused: ${message}`);
  process.exit(1);
}

function countEntries(dir) {
  let n = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    n += 1;
    if (statSync(p).isDirectory()) n += countEntries(p);
  }
  return n;
}

function dirBytes(dir) {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    total += st.isDirectory() ? dirBytes(p) : st.size;
  }
  return total;
}

function checkShots(dir) {
  if (!existsSync(dir)) fail("screenshots/ is missing");
  const shots = readdirSync(dir)
    .filter((n) => !n.startsWith("."))
    .filter((n) => [".png", ".jpg", ".jpeg"].includes(extname(n).toLowerCase()))
    .sort();
  if (shots.length < SHOT_MIN || shots.length > SHOT_MAX) {
    fail(`expected ${SHOT_MIN}–${SHOT_MAX} screenshots, found ${shots.length}`);
  }
  for (const name of shots) {
    const size = statSync(join(dir, name)).size;
    if (size > SHOT_MAX_BYTES) fail(`screenshot ${name} is ${size} bytes, over the 256 KiB cap`);
  }
  return shots;
}

function handIn() {
  const appDir = join(ROOT, "app");
  const shotsDir = join(ROOT, "screenshots");
  if (!existsSync(join(appDir, "index.html"))) fail("app/index.html is missing");

  const appFiles = countEntries(appDir);
  const appBytes = dirBytes(appDir);
  if (appFiles > APP_MAX_FILES) fail(`app/ holds ${appFiles} entries, over the 993 cap`);
  if (appBytes > APP_MAX_BYTES) fail(`app/ is ${appBytes} bytes, over the 16 MiB cap`);
  const shots = checkShots(shotsDir);

  mkdirSync(OUT, { recursive: true });
  cpSync(appDir, join(OUT, "app"), { recursive: true });
  mkdirSync(join(OUT, "screenshots"), { recursive: true });
  cpSync(shotsDir, join(OUT, "screenshots"), { recursive: true });

  const dossier = buildDossier(OUT, {
    text_max_bytes: 163840,
    screenshots: { max: SHOT_MAX, max_bytes: SHOT_MAX_BYTES },
    app_max_files: APP_MAX_FILES,
    app_max_bytes: APP_MAX_BYTES,
  });
  writeFileSync(join(OUT, "dossier.json"), dossier);

  const outFiles = countEntries(OUT);
  const outBytes = dirBytes(OUT);
  if (outFiles > OUT_MAX_ENTRIES) fail(`/output holds ${outFiles} entries, over the 1000 cap`);
  if (outBytes > OUT_MAX_BYTES) fail(`/output is ${outBytes} bytes, over the 64 MiB cap`);

  console.log(`japan-in-figures: ${shots.length} screenshots (${shots.join(", ")})`);
  console.log(`japan-in-figures: dossier ${dossier.length} bytes, ${outFiles} entries, ${outBytes} bytes in /output`);
}

handIn();
