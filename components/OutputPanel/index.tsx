"use client";

import { CodeView } from "./CodeView";
import { CopyButton } from "./CopyButton";
import { PreviewFrame } from "./PreviewFrame";
import { TabBar } from "./TabBar";
import { useClipboard } from "@/hooks/useClipboard";
import type { GenerationResult, TabView } from "@/types";

interface OutputPanelProps {
  result: GenerationResult | null;
  activeTab: TabView;
  onTabChange: (tab: TabView) => void;
  isGenerating: boolean;
}

export function OutputPanel({
  result,
  activeTab,
  onTabChange,
  isGenerating,
}: OutputPanelProps) {
  const { copied, copy } = useClipboard();

  return (
    <section className="flex min-h-0 w-[60%] flex-col bg-surface-card">
      <div className="flex shrink-0 items-center justify-between border-b border-hairline pr-4">
        <TabBar activeTab={activeTab} onChange={onTabChange} />
        {result?.code ? (
          <CopyButton
            copied={copied}
            onCopy={() => {
              if (result.code) void copy(result.code);
            }}
          />
        ) : null}
      </div>
      <div className="min-h-0 flex-1">
        {activeTab === "preview" ? (
          <PreviewFrame
            previewDoc={result?.previewDoc ?? null}
            hasCode={Boolean(result?.code)}
          />
        ) : (
          <CodeView
            code={result?.code ?? null}
            highlightedHtml={result?.highlightedHtml ?? null}
            isLoading={isGenerating && !result?.highlightedHtml}
          />
        )}
      </div>
    </section>
  );
}
