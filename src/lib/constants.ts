export const RELEASE_DATE = "2025-10-15";
export const RELEASE_BANNER = `Public preview ships on ${new Date(RELEASE_DATE).toLocaleDateString(
  "en-US",
  {
    month: "long",
    day: "numeric",
    year: "numeric",
  },
)} — join the list.`;

export const PIPELINE_STEPS = [
  {
    id: "desktop-commander",
    title: "Desktop-Commander",
    description: "Plan workspace actions and validate prerequisites before execution.",
    command: "agen mcp test desktop-commander",
  },
  {
    id: "context7",
    title: "Context7",
    description: "Summarize task history to seed deterministic plans and context windows.",
    command: "agen chat --model deepseek-chat",
  },
  {
    id: "duckduckgo",
    title: "DuckDuckGo",
    description: "Perform scoped search with trace persistence and cached snapshots.",
    command: "agen run --plan plans/research.yaml",
  },
  {
    id: "sequential-thinking",
    title: "SequentialThinking",
    description: "Force a 30-minute reasoning lock with checkpointed reflections.",
    command: "agen run --plan plans/sequential.yaml",
  },
  {
    id: "filesystem",
    title: "Filesystem",
    description: "Materialize artifacts under Desktop workspace with diff awareness.",
    command: "agen run --plan plans/filesystem.yaml",
  },
  {
    id: "review",
    title: "Review",
    description: "Lint and verify generated diffs before committing to history.",
    command: "agen review",
  },
  {
    id: "memory",
    title: "Memory",
    description: "Persist learnings as searchable vectors and counters.",
    command: "agen memory push",
  },
] as const;

export const FEATURE_BULLETS = [
  "Planner + Checker + Builder loop with multi-step lookahead",
  "MCP servers over stdio, sandboxed tool calls",
  "Deterministic plans with traceable artifacts",
  "Config as code and reproducible runs",
];
