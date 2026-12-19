// One Line: The Fridge at Midnight — one sentence, at most 280
// characters, written to /output/entry.txt. The fridge light turns a
// midnight snack run into an interrogation, and the leftovers confess.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'At midnight I open the fridge like it owes me answers, and the three-day-old rice, lit like a suspect, confesses it has been waiting all day to disappoint me again.';
const cap = 280;

if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
// Echo the line so the run log shows exactly what was entered.
console.log(entry);
