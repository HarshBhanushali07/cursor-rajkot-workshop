const FENCE_PATTERN = /```(?:tsx|jsx|html)\s*\n([\s\S]*?)```/i;

export function extractCode(markdown: string): string | null {
  const match = markdown.match(FENCE_PATTERN);
  return match?.[1]?.trim() ?? null;
}
