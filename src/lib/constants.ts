export const RELEASE_DATE = "2024-11-15";
export const RELEASE_VERSION = "0.9.0";

export const PIPELINE_STEPS = [
  {
    name: "Desktop-Commander",
    description: "Commands the workspace shell, orchestrating execution per plan.",
    code: "agen desktop",
  },
  {
    name: "Context7",
    description: "Synthesizes prior context and retrieves relevant traces for planning.",
    code: "agen context",
  },
  {
    name: "DuckDuckGo",
    description: "Performs network-bound lookup requests with deterministic caching.",
    code: "agen research",
  },
  {
    name: "SequentialThinking",
    description: "Thirty-minute structured reasoning interval with checkpointed notes.",
    code: "agen sequential",
  },
  {
    name: "Filesystem",
    description: "Applies mutations safely within the sandboxed workspace root.",
    code: "agen fs",
  },
  {
    name: "Review",
    description: "Runs automated validation and emits diff-oriented critiques.",
    code: "agen review",
  },
  {
    name: "Memory",
    description: "Archives distilled learnings and heuristics for future runs.",
    code: "agen memory",
  },
] as const;

export const FEATURE_BULLETS = [
  "Planner + Checker + Builder loop with multi-step lookahead",
  "MCP servers over stdio, sandboxed tool calls",
  "Deterministic plans with traceable artifacts",
  "Config as code and reproducible runs",
];
