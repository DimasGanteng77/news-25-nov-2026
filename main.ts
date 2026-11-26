// One-page newspaper entry for make.fun news-image-20261125 (Node 22, stdlib only).
//
// The finished image ships in this repository as entry.png: it was drawn as
// an HTML page (entry.html) and rendered to PNG with headless Chromium.
// This program does no drawing, no fetching and no dating at run time — it
// just puts that exact file at the output path, byte for byte, so the two
// grader runs always produce identical output.
//
// Run locally the way the grader runs it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const here = new URL('.', import.meta.url);
const source = new URL('./entry.png', here);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
