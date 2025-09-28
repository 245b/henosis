import { Container } from "@/components/container";

const rows = [
  {
    label: "Local control vs Cloud delegation",
    agen: "Runs under %USERPROFILE%\\Desktop with auditable plans and workspace isolation.",
    cloud: "Managed workers with remote state and opaque execution environments.",
  },
  {
    label: "Reproducibility",
    agen: "Deterministic plan YAML, history.json, and artifact hashes per run.",
    cloud: "Best-effort logs with variable tool versions and transient sandboxes.",
  },
  {
    label: "Tooling surface",
    agen: "MCP over stdio, Desktop Commander, Context7, DuckDuckGo, SequentialThinking, Filesystem, Memory.",
    cloud: "Limited to vendor-curated actions and rate-limited APIs.",
  },
];

export function ComparisonTable() {
  return (
    <section>
      <Container>
        <div className="border-ring/40 overflow-hidden rounded-2xl border">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="bg-surface/80 px-6 py-4 text-left text-sm font-semibold text-primary">
              Why teams pick Agen for terminal automation
            </caption>
            <thead>
              <tr className="border-ring/40 border-b text-xs uppercase tracking-wide text-muted">
                <th className="px-6 py-3">Capability</th>
                <th className="px-6 py-3">Agen</th>
                <th className="px-6 py-3">Cloud agent</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.label}
                  className="border-ring/40 border-b text-sm text-muted last:border-0"
                >
                  <th
                    scope="row"
                    className="px-6 py-4 text-left text-sm font-semibold text-primary"
                  >
                    {row.label}
                  </th>
                  <td className="px-6 py-4">{row.agen}</td>
                  <td className="px-6 py-4">{row.cloud}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
