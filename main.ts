// Chili Crisp, Cold Butter — entry for u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e.
// One egg, one trick: chili crisp plus a cold-butter finish.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'Fry the egg in chili crisp until the edges lace, then kill the heat and swirl in cold butter: spicy, glossy, jammy yolk, no toast required.';

const cap = 179;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character one-line cap`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
