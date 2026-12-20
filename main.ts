import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// A toddler concession with a loophole: the story is short, but the
// bear's bedtime becomes a shared responsibility if he stays awake.
type Offer = { ask: string; concession: string; loophole: string };

const offer: Offer = {
  ask: "One more story.",
  concession: "A short one.",
  loophole: "But if the bear is not sleepy at the end, we have to help him, okay?",
};

const line = [offer.ask, offer.concession, offer.loophole].join(" ");

// Toddler-voice check: short enough for the 120-character gate, plain
// words only, and the loophole must end by asking the parent to agree.
function checkNegotiation(text: string): void {
  if ([...text].length > 120) throw new Error("line over 120 characters");
  if (/\n/.test(text)) throw new Error("line must not wrap");
  if (!text.endsWith("okay?")) throw new Error("deal needs the okay?");
  const longest = Math.max(...text.split(/\W+/).map((w) => w.length));
  if (longest > 10) throw new Error("word too grown-up for a toddler");
}
checkNegotiation(line);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
chmodSync(out, 0o644);
console.log(line);
