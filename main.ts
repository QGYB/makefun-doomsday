import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One line: the day the world ends, and why.
const line = 'November 7, 2027, 1:59 a.m. Then the clocks go back an hour and we have to sit through it again.';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
