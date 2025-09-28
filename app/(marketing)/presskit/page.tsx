import { Container } from "@/components/layout/container";

export const metadata = {
  title: "Press kit",
};

const assets = [
  { name: "Logo - Monochrome", path: "/press/logo-mono.svg" },
  { name: "Logo - Color", path: "/press/logo-color.svg" },
  { name: "Wordmark", path: "/press/wordmark.svg" },
  { name: "Screenshot - Overview", path: "/press/screenshot-overview.png" },
];

export default function PressKitPage() {
  return (
    <Container className="space-y-12 pt-16">
      <div>
        <h1 className="text-4xl font-semibold text-text-primary">Press kit</h1>
        <p className="mt-4 max-w-2xl text-lg text-text-dim">
          Download official assets and reference materials. Use the press kit generator to
          bundle everything into a zip archive.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {assets.map((asset) => (
          <div
            key={asset.name}
            className="rounded-3xl border border-ring/60 bg-surface/70 p-6 shadow-glass"
          >
            <p className="text-sm font-semibold text-text-primary">{asset.name}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-text-dim">
              {asset.path}
            </p>
            <a
              href={asset.path}
              className="mt-4 inline-flex rounded-full border border-ring/60 px-4 py-2 text-xs uppercase tracking-[0.3em] text-text-dim transition-colors hover:border-ember hover:text-ember"
            >
              Download
            </a>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-ring/60 bg-surface/70 p-6 shadow-glass">
        <h2 className="text-xl font-semibold text-text-primary">Generate press kit</h2>
        <p className="mt-2 text-sm text-text-dim">
          Run{" "}
          <code className="rounded bg-background/80 px-2 py-1">
            npm run build && node scripts/make-presskit.ts
          </code>{" "}
          to produce{" "}
          <code className="rounded bg-background/80 px-2 py-1">public/presskit.zip</code>.
        </p>
      </div>
    </Container>
  );
}
