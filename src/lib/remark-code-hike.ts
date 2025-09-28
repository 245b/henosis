import { getHighlighter } from "shiki";
import { visit } from "unist-util-visit";
import type { Plugin } from "unified";

let highlighterPromise: ReturnType<typeof getHighlighter> | null = null;

async function getSingletonHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = getHighlighter({
      themes: ["github-dark"],
      langs: ["typescript", "bash", "json", "yaml", "markdown"],
    });
  }
  return highlighterPromise;
}

export const remarkCodeHike: Plugin = () => {
  return async (tree) => {
    const highlighter = await getSingletonHighlighter();

    visit(tree, "code", (node: any) => {
      const lang = node.lang ?? "plaintext";
      try {
        const html = highlighter.codeToHtml(node.value, { lang, theme: "github-dark" });
        node.type = "html";
        node.value = html;
      } catch (error) {
        console.warn(`Shiki highlight failed for language ${lang}`, error);
      }
    });
  };
};
