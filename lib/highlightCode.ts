import { createHighlighter, type Highlighter } from "shiki";

let highlighter: Highlighter | null = null;

async function getHighlighter(): Promise<Highlighter> {
  if (!highlighter) {
    highlighter = await createHighlighter({
      themes: ["tokyo-night"],
      langs: ["tsx", "jsx", "typescript", "javascript"],
    });
  }
  return highlighter;
}

export async function highlightCode(code: string, lang = "tsx"): Promise<string> {
  const hl = await getHighlighter();
  return hl.codeToHtml(code, {
    lang,
    theme: "tokyo-night",
  });
}
