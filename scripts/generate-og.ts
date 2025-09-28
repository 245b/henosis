import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import matter from "gray-matter";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const routes = [
  { slug: "", title: "Henosis" },
  { slug: "features", title: "Features" },
  { slug: "how-it-works", title: "How It Works" },
  { slug: "roadmap", title: "Roadmap" },
  { slug: "pricing", title: "Pricing" },
  { slug: "download", title: "Download" },
  { slug: "presskit", title: "Press Kit" },
];

async function main() {
  const outDir = path.join(__dirname, "..", "public", "og");
  await fs.mkdir(outDir, { recursive: true });

  for (const route of routes) {
    const file = path.join(outDir, `${route.slug || "index"}.json`);
    await fs.writeFile(
      file,
      JSON.stringify(
        {
          title: route.title,
          generatedAt: new Date().toISOString(),
        },
        null,
        2
      )
    );
  }

  const changelogDir = path.join(__dirname, "..", "content", "changelog");
  const entries = await fs.readdir(changelogDir);
  for (const entry of entries) {
    if (!entry.endsWith(".mdx")) continue;
    const filePath = path.join(changelogDir, entry);
    const raw = await fs.readFile(filePath, "utf-8");
    const { data } = matter(raw);
    const slug = entry.replace(/\.mdx$/, "");
    await fs.writeFile(
      path.join(outDir, `changelog-${slug}.json`),
      JSON.stringify(
        {
          title: data.title ?? slug,
          date: data.date ?? null,
          generatedAt: new Date().toISOString(),
        },
        null,
        2
      )
    );
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
