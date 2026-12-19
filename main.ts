// Midnight fridge interrogation, filed as a single line.
// The rice has had three days to prepare its statement, and it shows.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// The fridge at midnight is a tiny theatre: light spills out, leftovers audition.
// This entry leans on that familiar late-night snack pilgrimage for its joke.
// Keeping the line short matters, because the cap rewards a clean single beat.
// A sprawling explanation would flatten the punchline before it lands.
// So the output stays to one crisp, quotable moment at the fridge door.
// It should read instantly, even to someone half-asleep and hungry.
// That restraint is deliberate: brevity is the timing mechanism here.

const entry =
  "At midnight I open the fridge like it owes me answers, and the three-day-old rice, lit like a suspect, confesses it has been waiting all day to disappoint me again.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
