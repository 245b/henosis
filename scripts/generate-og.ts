import fs from "node:fs";
import path from "node:path";

const routes = [
  { slug: "home", title: "Agen — local-first terminal agent" },
  { slug: "features", title: "Features" },
  { slug: "pricing", title: "Pricing" },
];

const outputDir = path.join(process.cwd(), "public/og");

fs.mkdirSync(outputDir, { recursive: true });

async function main() {
  for (const route of routes) {
    const url = `http://localhost:3000/og?title=${encodeURIComponent(route.title)}`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Failed to render OG image for ${route.slug}: ${res.status}`);
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(path.join(outputDir, `${route.slug}.png`), buffer);
    console.log(`Generated OG image for ${route.slug}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
