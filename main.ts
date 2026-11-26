import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny one-line review, in the dog's own voice: a grudge about
// the daily visit, the interrupted nap, and the ball never thrown.
const review =
  "Two paws down. He rings the bell, wakes me from my 14th nap, then leaves without throwing the ball. 0/10.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(review);
