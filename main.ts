// The alarm clock has kept the receipts. Five rings, five reads, no reply
// worth the name — so the text it finally sends is just the log, plus who
// has already given up on the morning.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Nine minutes apart, the way the snooze button actually spaces them.
const snoozes = ["6:00", "6:09", "6:18", "6:27", "6:36"];

function fifthSnoozeText(): string {
  const receipts = snoozes.join(", ");
  const fallout =
    "The shower left the group chat, the cold floor is waiting, " +
    "and your 7:30 meeting saw you typing.";
  return `Read ${receipts}. ${fallout}`;
}

const entry = fifthSnoozeText();

// The gate is 1 to 139 characters; refuse to write anything outside it.
if (entry.length < 1 || entry.length > 139) {
  throw new Error(`entry length ${entry.length} is outside the 1-139 gate`);
}
if (entry.includes("\n")) {
  throw new Error("entry must stay a single line");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(entry);
