import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Your birthday is my Wi-Fi password. I typed it eleven times yesterday for guests, and somehow never once thought of you.";

const line = excuse.trim();
if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry must be one line of 1 to 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
