import fs from "node:fs";
import path from "node:path";
import { Metadata } from "next";
import { Container } from "@/components/container";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Press kit",
  description: "Logos, colors, and screenshots for Agen.",
};

const assetsDir = path.join(process.cwd(), "public/press");

function getAssets() {
  if (!fs.existsSync(assetsDir)) return [] as { name: string; path: string }[];
  return fs.readdirSync(assetsDir).map((file) => ({ name: file, path: `/press/${file}` }));
}

export default function PressKitPage() {
  const assets = getAssets();

  return (
    <div className="py-16">
      <Container className="space-y-8">
        <div>
          <h1 className="text-4xl font-semibold text-primary">Press kit</h1>
          <p className="text-sm text-muted">
            Download vector logos, palette tokens, and interface captures.
          </p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Assets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted">
            <ul className="list-disc space-y-2 pl-6">
              {assets.map((asset) => (
                <li key={asset.name}>
                  <a href={asset.path} download className="hover:text-amber/80 text-amber">
                    {asset.name}
                  </a>
                </li>
              ))}
            </ul>
            <p>
              Use `npm run generate:og` for Open Graph images and `node scripts/make-presskit.ts` to
              bundle a zip.
            </p>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
