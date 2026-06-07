import { generateWithStream } from "@/lib/cursorAgent";
import type { Message } from "@/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RATE_LIMIT = 10;
const WINDOW_MS = 60_000;
const MAX_PROMPT_LENGTH = 2000;

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT) return false;

  entry.count += 1;
  return true;
}

function buildPrompt(prompt: string, messages: Message[]): string {
  const history = messages
    .slice(-6)
    .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
    .join("\n\n");

  return history ? `${history}\n\nUser: ${prompt}` : prompt;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (!checkRateLimit(ip)) {
    return Response.json(
      { error: "Rate limit exceeded. Try again in a minute." },
      { status: 429 },
    );
  }

  let body: { prompt?: string; messages?: Message[] };

  try {
    body = (await request.json()) as { prompt?: string; messages?: Message[] };
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const prompt = body.prompt?.trim();
  if (!prompt) {
    return Response.json({ error: "Prompt is required" }, { status: 400 });
  }

  if (prompt.length > MAX_PROMPT_LENGTH) {
    return Response.json(
      { error: `Prompt must be under ${MAX_PROMPT_LENGTH} characters` },
      { status: 400 },
    );
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  const fullPrompt = buildPrompt(prompt, messages);

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: string) => {
        controller.enqueue(encoder.encode(`data: ${data}\n\n`));
      };

      try {
        await generateWithStream(fullPrompt, (delta) => {
          send(JSON.stringify({ type: "delta", content: delta }));
        }, request.signal);

        send("[DONE]");
        controller.close();
      } catch (err) {
        const { CursorAgentError } = await import("@cursor/sdk");
        const message =
          err instanceof CursorAgentError
            ? err.message
            : err instanceof Error
              ? err.message
              : "Generation failed";

        send(JSON.stringify({ type: "error", error: message }));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
