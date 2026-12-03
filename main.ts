import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line =
  "Tidak: air hujan membasahi bumi, air mata membasahi hati — sama-sama jatuh, beda yang menampung.";
writeFileSync(`${out}/entry.txt`, line + "\n");
