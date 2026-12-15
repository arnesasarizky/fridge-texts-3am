import { mkdirSync, writeFileSync } from "node:fs";

const entryText =
  "3:07 a.m. — fourth visit tonight. The rice is still rice, the cheese is still judging you, and I have started charging rent for the light.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText);
process.stdout.write(entryText + "\n");
