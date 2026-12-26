// Santa's Backup Reindeer: one line, at most 160 characters.
// The name carries the joke: Sir-Plus is surplus, dressed since October,
// and only flies when a first-string reindeer calls in sick.
import { writeFileSync } from "node:fs";

const backupName = "Sir-Plus";
const line = `Meet ${backupName}, Santa's backup reindeer: he only flies when someone calls in sick, and he has been dressed since October.`;
if (!line.includes(backupName)) throw new Error("line must name the backup reindeer");

if (line.length > 160) throw new Error(`line is ${line.length} chars, cap is 160`);
console.log(line);
try {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  writeFileSync(`${dir}/entry.txt`, line + "\n", { mode: 0o644 });
} catch {
  // Stdout is the entry when no output directory is mounted.
}
