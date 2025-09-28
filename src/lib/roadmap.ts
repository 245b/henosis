export type RoadmapItem = {
  id: string;
  title: string;
  description: string;
  status: "now" | "next" | "later";
};

export const roadmapItems: RoadmapItem[] = [
  {
    id: "deterministic-runners",
    title: "Deterministic runner orchestration",
    description: "Lock MCP invocation order with hermetic snapshots for reproducibility.",
    status: "now",
  },
  {
    id: "artifact-diffing",
    title: "Artifact diff timelines",
    description: "Visualize sequential plan artifacts with inline source compares.",
    status: "now",
  },
  {
    id: "macos-support",
    title: "macOS workspace support",
    description: "Extend Desktop-Commander sandboxing to macOS host semantics.",
    status: "next",
  },
  {
    id: "plan-marketplace",
    title: "Plan template exchange",
    description: "Shareable YAML plan catalog with signature verification.",
    status: "next",
  },
  {
    id: "enterprise-sso",
    title: "Enterprise identity integration",
    description: "OIDC bridge for on-prem identity providers.",
    status: "later",
  },
  {
    id: "adaptive-memory",
    title: "Adaptive memory clustering",
    description: "Richer heuristics for cross-project generalization without drift.",
    status: "later",
  },
];
