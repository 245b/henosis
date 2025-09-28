import { comparisonRows } from "@/src/lib/comparison";

export function ComparisonTable() {
  return (
    <div className="overflow-hidden rounded-3xl border border-ring/60 bg-surface/70">
      <table className="w-full border-collapse text-left text-sm text-text-dim">
        <caption className="sr-only">
          Comparison of Agen against remote-first agents.
        </caption>
        <thead className="bg-background/70 text-xs uppercase tracking-[0.3em] text-text-dim">
          <tr>
            <th scope="col" className="px-6 py-4 text-text-dim">
              Capability
            </th>
            <th scope="col" className="px-6 py-4 text-text-primary">
              Agen
            </th>
            <th scope="col" className="px-6 py-4 text-text-primary">
              Cloud Delegation
            </th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map((row) => (
            <tr key={row.label} className="border-t border-ring/60">
              <th
                scope="row"
                className="px-6 py-4 text-sm font-semibold text-text-primary"
              >
                {row.label}
              </th>
              <td className="px-6 py-4 text-sm text-text-dim">{row.agen}</td>
              <td className="px-6 py-4 text-sm text-text-dim">{row.alt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
