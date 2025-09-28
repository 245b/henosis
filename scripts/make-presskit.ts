import fs from "node:fs";
import path from "node:path";
import archiver from "archiver";

const outputPath = path.join(process.cwd(), "public/presskit.zip");
const pressDir = path.join(process.cwd(), "public/press");

fs.mkdirSync(pressDir, { recursive: true });

const output = fs.createWriteStream(outputPath);
const archive = archiver("zip", { zlib: { level: 9 } });

output.on("close", () => {
  console.log(`Press kit generated: ${archive.pointer()} total bytes`);
});

archive.on("error", (err) => {
  throw err;
});

archive.pipe(output);
archive.directory(pressDir, false);
archive.finalize();
