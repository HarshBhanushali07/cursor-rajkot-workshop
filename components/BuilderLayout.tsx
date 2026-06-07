"use client";

import { useCallback, useRef } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import { OutputPanel } from "@/components/OutputPanel";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { StatusBar } from "@/components/ui/StatusBar";
import { TopBar } from "@/components/ui/TopBar";
import { useGenerate } from "@/hooks/useGenerate";

export function BuilderLayout() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const isNearBottom = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return true;
    const threshold = 80;
    return el.scrollHeight - el.scrollTop - el.clientHeight < threshold;
  }, []);

  const scrollToBottom = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  const {
    messages,
    streamingContent,
    isGenerating,
    error,
    result,
    activeTab,
    setActiveTab,
    elapsedMs,
    generate,
    stop,
    regenerate,
    clear,
    retry,
  } = useGenerate({ isNearBottom, onScrollToBottom: scrollToBottom });

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-canvas">
      <TopBar />
      {error ? (
        <ErrorBanner message={error} onRetry={retry} />
      ) : null}
      <div className="flex min-h-0 flex-1">
        <ChatPanel
          messages={messages}
          streamingContent={streamingContent}
          isGenerating={isGenerating}
          onGenerate={generate}
          onScrollContainerRef={(el) => {
            scrollContainerRef.current = el;
          }}
        />
        <OutputPanel
          result={result}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isGenerating={isGenerating}
        />
      </div>
      <StatusBar
        elapsedMs={elapsedMs}
        isGenerating={isGenerating}
        onStop={stop}
        onRegenerate={regenerate}
        onClear={clear}
        hasMessages={messages.length > 0}
      />
    </div>
  );
}
