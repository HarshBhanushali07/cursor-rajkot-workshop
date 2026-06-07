"use client";

import { useState } from "react";
import { GenerateButton } from "./GenerateButton";
import { ExampleLinks } from "@/components/ui/ExampleLinks";

interface ChatInputProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
  hasMessages: boolean;
}

export function ChatInput({ onGenerate, isGenerating, hasMessages }: ChatInputProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = () => {
    if (!prompt.trim() || isGenerating) return;
    onGenerate(prompt);
    setPrompt("");
  };

  return (
    <div className="shrink-0 space-y-3 border-t border-hairline bg-canvas px-4 py-4">
      {!hasMessages ? (
        <ExampleLinks
          onSelect={(example) => {
            setPrompt(example);
          }}
        />
      ) : null}
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
          }
        }}
        placeholder="Describe a React component..."
        rows={3}
        maxLength={2000}
        disabled={isGenerating}
        className="w-full resize-none rounded-md border border-hairline-strong bg-surface-card px-4 py-3 text-base text-ink placeholder:text-muted-soft focus:border-primary focus:outline-none disabled:opacity-60"
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted">{prompt.length}/2000</span>
        <GenerateButton
          onClick={handleSubmit}
          disabled={!prompt.trim()}
          isLoading={isGenerating}
        />
      </div>
    </div>
  );
}
