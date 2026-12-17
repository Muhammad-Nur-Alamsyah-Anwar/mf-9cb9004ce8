import { mkdir, writeFile } from "node:fs/promises";

const EXCUSE =
  "The last cookie asked me to eat it. It said the others were talking about it behind its back.";

const OUTPUT_DIR = "/output";
const ENTRY_PATH = `${OUTPUT_DIR}/entry.txt`;

async function writeEntry(text: string): Promise<void> {
  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(ENTRY_PATH, text, "utf8");
}

await writeEntry(EXCUSE);
