import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One line: the day the world ends, and why.
const LINE = 'April 22, 2034, Earth Day: the zoo cuts the ribbon on a replica Earth, and the real one goes to live on a farm upstate. A very nice man is already driving it there.';

if (LINE.length < 1 || LINE.length > 200 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry must be a single line of 1-200 characters (got ${LINE.length})`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), LINE, 'utf8');
