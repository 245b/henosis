import { getHighlighter } from "shiki";

let highlighterPromise: ReturnType<typeof getHighlighter> | null = null;

export async function loadShiki() {
  if (!highlighterPromise) {
    highlighterPromise = getHighlighter({
      themes: ["nord"],
      langs: ["ts", "tsx", "js", "bash", "json", "yaml"],
    });
  }
  return highlighterPromise;
}
