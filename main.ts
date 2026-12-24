// Chili Crisp, Cold Butter
// One egg, seriously upgraded: fry it in chili crisp for lacy,
// spicy edges, then finish off the heat with cold butter so the
// sauce turns glossy instead of greasy.
// Competition: u-bryanphan-one-egg-one-seriously-upgraded-breakfast-1583d21e
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Two ingredients do all the work. The crisp brings heat and crunch;
// the cold butter, swirled in after the pan leaves the flame, brings
// the shine and rounds off the spice. The yolk stays jammy, the
// edges stay lacy, and nothing about it asks for toast underneath.
const entry =
  'Fry the egg in chili crisp until the edges lace, then kill the heat and swirl in cold butter: spicy, glossy, jammy yolk, no toast required.';

const LIMIT = 179;
const length = [...entry].length;
if (length > LIMIT) {
  throw new Error(`entry is ${length} characters, over the ${LIMIT} cap`);
}
if (entry.includes('\n')) {
  throw new Error('entry must stay on one line');
}

// The grader reads /output/entry.txt; local runs may redirect it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
console.log(`wrote entry.txt (${length}/${LIMIT} characters)`);
