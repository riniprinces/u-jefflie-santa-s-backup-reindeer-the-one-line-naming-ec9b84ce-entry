/**
 * One line. One reindeer. One reason he never starts.
 *
 * Why "Procrastinancer" wins the naming contest:
 *   1. The name is the joke. Prancer + procrastination tells you he
 *      belongs on Santa's team and exactly why he is stuck on the bench:
 *      he is never, ever ready on time.
 *   2. 1823 is when the famous eight were named in print, so his debut
 *      has been "next Christmas" for roughly two hundred years. That
 *      single date buys centuries of backstory for four characters.
 *   3. Economy and voice: an announcer's "Meet ..." opens it, a plain
 *      promise carries the middle, and the final one-word sentence
 *      "Probably." pulls the rug out at the last possible moment.
 *
 * Angles considered and dropped:
 *   - Tinselitis (sneezes glitter): needs a diagnosis, not a name.
 *   - Sir Lags-a-Lot: the first pun anyone would find, so not original.
 *   - Rudolph's Receipt: witty, but turns the reindeer into paperwork.
 *   - Designated Dasher: neat sound, no character, nowhere to land.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LIMIT = 160;
const DESTINATION = "/output/entry.txt";

const ENTRY =
  "Meet Procrastinancer, Santa's backup reindeer — he was meant to debut in 1823, but he'll be ready by next Christmas. Probably.";

type Problem = string;

function check(text: string): Problem[] {
  const problems: Problem[] = [];
  if (!text.trim()) problems.push("line is empty");
  if (/[\r\n]/.test(text)) problems.push("line contains a line break");
  if (text.length > LIMIT) {
    problems.push(`line is ${text.length} chars; limit is ${LIMIT}`);
  }
  return problems;
}

function publish(text: string): void {
  const problems = check(text);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  mkdirSync(dirname(DESTINATION), { recursive: true });
  writeFileSync(DESTINATION, `${text}\n`, "utf8");
}

publish(ENTRY);
console.log(ENTRY);
console.log(`chars: ${ENTRY.length}/${LIMIT}`);
