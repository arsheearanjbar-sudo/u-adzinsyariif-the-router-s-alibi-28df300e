import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const line =
  "I dropped the WiFi right as he knelt — his phone was googling 'is this ring real' and I didn't want to be the one to answer.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(`${out}/${f}`, { recursive: true, force: true });
writeFileSync(`${out}/entry.txt`, line + "\n");
