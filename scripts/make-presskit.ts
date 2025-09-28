import { createWriteStream } from "fs";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { pipeline } from "stream/promises";
import archiver from "archiver";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const pressDir = path.join(__dirname, "..", "public", "press");
  const outPath = path.join(__dirname, "..", "public", "presskit.zip");
  await fs.mkdir(pressDir, { recursive: true });

  const output = createWriteStream(outPath);
  const archive = archiver("zip", { zlib: { level: 9 } });

  archive.directory(pressDir, false);
  await pipeline(archive, output);
  archive.finalize();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
