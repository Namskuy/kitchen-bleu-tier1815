// Kitchen Bleu, plain-words tier version.
// One short recipe to /output/entry.txt (gate: 1-800 chars UTF-8).
// Plain kitchen wording is judge criterion 5; the previous two-stage
// 30g entry (round 1: 1779/5089) read like lab shorthand, so this
// version says every step the way a beginner would say it, in one
// stage, at a round 50g batch that is easy to weigh and check.
// Revision: strength (20%) stated up front; patch test stays last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Kitchen Bleu inspired by Bleu de Chanel, 50g (20%): 10g oils + 40g perfumer's alcohol.
Top: lemon 1.7g, mint 0.7g. Heart: grapefruit 1.3g, ginger 1.0g. Base: cedarwood 2.3g, sandalwood 1.8g, incense 1.2g. Oils total 10g.
1) Bottle on a kitchen scale. Add base, then heart, then top oils, checking the scale each time.
2) Add alcohol, lid on, shake 30 seconds.
3) Rest 14 days in a cool dark cupboard; shake daily week one, then leave alone.
4) Cloudy? Chill overnight, pour through a coffee filter into a spray bottle, label date. Store cool, dark.
Wear 2 sprays, do not rub: lemon-mint, grapefruit-ginger, then cedar-sandalwood-incense. Too sharp? Next batch: 0.2g less mint, 0.2g more sandalwood.
Patch test: spray a little on inner arm, wait 24 hours; stop if it itches, burns or turns red.`;

// Fail loudly rather than emit an out-of-gate entry.
const chars = [...entry].length;
if (chars < 1 || chars > 800) {
  throw new Error(`entry is ${chars} chars, outside the 1-800 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
