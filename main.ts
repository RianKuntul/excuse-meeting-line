// The Funniest Excuse for Skipping a Meeting.
// One razor-sharp line, 200 characters or fewer, that gets you out of a
// pointless meeting.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a sharper excuse — the meeting exists to discuss the work,
// so the work itself is the prior engagement. Fresh angle, no stock
// wifi/cat/dentist excuse, and it lands with a nod of recognition.
const ENTRY =
  "Sorry, I can't make it — I have a prior engagement with the actual work this meeting was called to discuss.";

// The gate: 1 to 200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
