import { cn } from "@/lib/cn";
import type { Message } from "@/types";

interface MessageBubbleProps {
  message: Message;
  isStreaming?: boolean;
}

export function MessageBubble({ message, isStreaming }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn("flex", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[90%] rounded-lg px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "bg-ink text-canvas"
            : "border border-hairline bg-surface-card text-body",
        )}
        aria-live={isStreaming ? "polite" : undefined}
      >
        <p className="whitespace-pre-wrap break-words">{message.content}</p>
        {isStreaming ? (
          <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-primary" />
        ) : null}
      </div>
    </div>
  );
}
