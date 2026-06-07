"use client";

import { useCallback } from "react";
import { ChatInput } from "./ChatInput";
import { MessageList } from "./MessageList";
import type { Message } from "@/types";

interface ChatPanelProps {
  messages: Message[];
  streamingContent: string;
  isGenerating: boolean;
  onGenerate: (prompt: string) => void;
  onScrollContainerRef: (el: HTMLDivElement | null) => void;
}

export function ChatPanel({
  messages,
  streamingContent,
  isGenerating,
  onGenerate,
  onScrollContainerRef,
}: ChatPanelProps) {
  const handleScrollRef = useCallback(
    (el: HTMLDivElement | null) => {
      onScrollContainerRef(el);
    },
    [onScrollContainerRef],
  );

  return (
    <section className="flex min-h-0 w-[40%] flex-col border-r border-hairline bg-canvas">
      <div className="shrink-0 border-b border-hairline px-4 py-3">
        <h2 className="text-base font-semibold text-ink">Chat</h2>
        <p className="text-sm text-muted">Describe the component you want</p>
      </div>
      <MessageList
        messages={messages}
        streamingContent={streamingContent}
        isGenerating={isGenerating}
        onScrollRef={handleScrollRef}
      />
      <ChatInput
        onGenerate={onGenerate}
        isGenerating={isGenerating}
        hasMessages={messages.length > 0}
      />
    </section>
  );
}
