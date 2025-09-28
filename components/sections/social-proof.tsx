import { Avatar } from "./social/avatar";

const logos = [
  "Terminal Forge",
  "Vector Systems",
  "Copper Labs",
  "Stackbound",
  "Northwind Research",
];

export function SocialProof() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center text-sm text-text-dim">
      <div className="flex -space-x-2">
        {[0, 1, 2, 3, 4].map((index) => (
          <Avatar key={index} index={index} />
        ))}
      </div>
      <p className="max-w-2xl">
        Product teams building compliance-sensitive agents test Agen to guarantee local
        control and produce reproducible plan evidence.
      </p>
      <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-[0.3em] text-text-dim/80">
        {logos.map((logo) => (
          <span key={logo}>{logo}</span>
        ))}
      </div>
    </div>
  );
}
