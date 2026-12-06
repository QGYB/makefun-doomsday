import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One line: the day the world ends, and why.
const LINE = "May 29, 2033, Everest's 80th anniversary: four hundred climbers queue at the summit of what turns out to be Earth's egg tooth. It pips at noon.";

if (LINE.length < 1 || LINE.length > 200 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry must be a single line of 1-200 characters (got ${LINE.length})`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');
