import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Your birthday is my Wi-Fi password. I typed it eleven times yesterday for guests, and somehow never once thought of you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
