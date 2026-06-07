"use client";

import { useCallback, useRef, useState } from "react";
import { buildIframeDoc } from "@/lib/buildIframeDoc";
import { extractCode } from "@/lib/extractCode";
import type { GenerationResult, Message, TabView } from "@/types";

interface UseGenerateOptions {
  onScrollToBottom?: () => void;
  isNearBottom?: () => boolean;
}

export function useGenerate(options: UseGenerateOptions = {}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [streamingContent, setStreamingContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [activeTab, setActiveTab] = useState<TabView>("preview");
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const lastPromptRef = useRef<string>("");

  const generate = useCallback(
    async (prompt: string, generateOptions?: { skipUserMessage?: boolean }) => {
      if (!prompt.trim() || isGenerating) return;

      setError(null);
      setIsGenerating(true);
      setStreamingContent("");
      setResult(null);
      lastPromptRef.current = prompt.trim();
      startTimeRef.current = Date.now();

      if (!generateOptions?.skipUserMessage) {
        const userMessage: Message = {
          id: crypto.randomUUID(),
          role: "user",
          content: prompt.trim(),
          createdAt: Date.now(),
        };
        setMessages((prev) => [...prev, userMessage]);
      }

      abortRef.current = new AbortController();

      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: prompt.trim(), messages }),
          signal: abortRef.current.signal,
        });

        if (!response.ok) {
          const data = (await response.json()) as { error?: string };
          throw new Error(data.error ?? `Request failed (${response.status})`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No response stream");

        const decoder = new TextDecoder();
        let buffer = "";
        let fullText = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const payload = line.slice(6);

            if (payload === "[DONE]") {
              const code = extractCode(fullText);
              let highlightedHtml: string | null = null;
              let previewDoc: string | null = null;

              if (code) {
                previewDoc = buildIframeDoc(code);
                try {
                  const { highlightCode } = await import("@/lib/highlightCode");
                  highlightedHtml = await highlightCode(code);
                } catch {
                  highlightedHtml = null;
                }
              }

              setResult({
                raw: fullText,
                code,
                highlightedHtml,
                previewDoc,
              });

              const assistantMessage: Message = {
                id: crypto.randomUUID(),
                role: "assistant",
                content: fullText,
                createdAt: Date.now(),
              };

              setMessages((prev) => [...prev, assistantMessage]);
              setStreamingContent("");
              setElapsedMs(
                startTimeRef.current ? Date.now() - startTimeRef.current : null,
              );
              continue;
            }

            try {
              const event = JSON.parse(payload) as {
                type: string;
                content?: string;
                error?: string;
              };

              if (event.type === "delta" && event.content) {
                fullText += event.content;
                setStreamingContent(fullText);
                if (options.isNearBottom?.()) {
                  options.onScrollToBottom?.();
                }
              } else if (event.type === "error") {
                throw new Error(event.error ?? "Stream error");
              }
            } catch (parseErr) {
              if (parseErr instanceof SyntaxError) continue;
              throw parseErr;
            }
          }
        }
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          setStreamingContent("");
          return;
        }
        setError(err instanceof Error ? err.message : "Generation failed");
      } finally {
        setIsGenerating(false);
        abortRef.current = null;
      }
    },
    [isGenerating, messages, options],
  );

  const stop = useCallback(() => {
    abortRef.current?.abort();
    setIsGenerating(false);
    setStreamingContent("");
  }, []);

  const regenerate = useCallback(() => {
    if (lastPromptRef.current) {
      void generate(lastPromptRef.current, { skipUserMessage: true });
    }
  }, [generate]);

  const clear = useCallback(() => {
    stop();
    setMessages([]);
    setStreamingContent("");
    setResult(null);
    setError(null);
    setElapsedMs(null);
    lastPromptRef.current = "";
  }, [stop]);

  const retry = useCallback(() => {
    setError(null);
    if (lastPromptRef.current) {
      setMessages((prev) => prev.slice(0, -1));
      void generate(lastPromptRef.current);
    }
  }, [generate]);

  return {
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
  };
}
