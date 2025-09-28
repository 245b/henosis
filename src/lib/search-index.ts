import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { buildDocsSearchIndex } from "./docs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT = path.join(__dirname, "..", "..", "public", "docs-search.json");

export function writeDocsIndex() {
  const index = buildDocsSearchIndex();
  fs.writeFileSync(OUTPUT, JSON.stringify(index, null, 2));
}

if (process.argv[1] === __filename) {
  writeDocsIndex();
}
