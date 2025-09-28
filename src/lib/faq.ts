export type FAQItem = {
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    question: "How does Agen execute plans offline?",
    answer:
      "Plans hydrate MCP servers over stdio, executing within a locked workspace path and using cached lookups for deterministic runs.",
  },
  {
    question: "Can I self-host the tooling stack?",
    answer:
      "Yes. All components run locally, and Docker usage is optional—Agent.exe ships as a self-contained SEA bundle.",
  },
  {
    question: "What telemetry is collected?",
    answer: "None. Agen performs no outbound calls beyond explicit MCP requests.",
  },
];
