import * as fs from "fs";

// One whole story in a single line: a nine-year ritual, a change,
// and a knock at the door that reverses who was caring for whom.
const line =
  "For 9 years, Ben bought 3 oranges every Friday and left 1 on his neighbor Mrs. Lee's step; " +
  "the Friday he could afford only 2, she knocked holding 3: 'Your turn to be remembered.'";

if (line.length < 1 || line.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

if (!fs.existsSync("/output")) {
  fs.mkdirSync("/output", { recursive: true });
}
fs.writeFileSync("/output/entry.txt", line + "\n");
