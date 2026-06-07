"use client";

import { useEffect, useRef } from "react";
import { MessageBubble } from "./MessageBubble";
import type { Message } from "@/types";

interface MessageListProps {
  messages: Message[];
  streamingContent: string;
  isGenerating: boolean;
  onScrollRef?: (el: HTMLDivElement | null) => void;
}

export function MessageList({
  messages,
  streamingContent,
  isGenerating,
  onScrollRef,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (onScrollRef) {
      onScrollRef(
        (bottomRef.current?.parentElement as HTMLDivElement | null) ?? null,
      );
    }
  }, [onScrollRef]);

  const streamingMessage: Message | null =
    isGenerating && streamingContent
      ? {
          id: "streaming",
          role: "assistant",
          content: streamingContent,
          createdAt: Date.now(),
        }
      : null;

  return (
    <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
      {streamingMessage ? (
        <MessageBubble message={streamingMessage} isStreaming />
      ) : null}
      <div ref={bottomRef} />
    </div>
  );
}
