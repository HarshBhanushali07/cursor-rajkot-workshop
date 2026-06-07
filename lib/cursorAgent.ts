const SYSTEM_PROMPT = `You are a React component generator. Output ONLY a single fenced code block with language tsx.
Rules:
- Use functional components with TypeScript
- Use Tailwind CSS for styling
- Export default the main component
- No explanations outside the code fence
- Keep components self-contained with no external imports except React hooks`;

export async function generateWithStream(
  prompt: string,
  onDelta: (text: string) => void,
  signal?: AbortSignal,
): Promise<string> {
  const apiKey = process.env.CURSOR_API_KEY;
  if (!apiKey) {
    throw new Error("CURSOR_API_KEY is not configured");
  }

  const fullPrompt = `${SYSTEM_PROMPT}\n\nUser request: ${prompt}`;

  const { Agent } = await import("@cursor/sdk");

  await using agent = await Agent.create({
    apiKey,
    model: { id: "composer-2.5" },
    local: { cwd: process.cwd() },
  });

  const run = await agent.send(fullPrompt);

  if (signal) {
    signal.addEventListener("abort", () => {
      if (run.supports("cancel")) {
        void run.cancel();
      }
    });
  }

  let fullText = "";

  for await (const event of run.stream()) {
    if (signal?.aborted) break;

    if (event.type === "assistant") {
      for (const block of event.message.content) {
        if (block.type === "text") {
          fullText += block.text;
          onDelta(block.text);
        }
      }
    }
  }

  const result = await run.wait();
  if (result.status === "error") {
    throw new Error(`Agent run failed: ${result.id}`);
  }

  return fullText;
}
