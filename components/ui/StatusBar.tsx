import { cn } from "@/lib/cn";

interface StatusBarProps {
  elapsedMs: number | null;
  isGenerating: boolean;
  onStop?: () => void;
  onRegenerate?: () => void;
  onClear?: () => void;
  hasMessages: boolean;
}

export function StatusBar({
  elapsedMs,
  isGenerating,
  onStop,
  onRegenerate,
  onClear,
  hasMessages,
}: StatusBarProps) {
  return (
    <footer className="flex h-12 shrink-0 items-center justify-between border-t border-hairline bg-canvas px-6 font-mono text-xs text-muted">
      <span>
        {elapsedMs !== null ? `${elapsedMs}ms` : "Ready"}
        {isGenerating ? " · generating" : ""}
      </span>
      <div className="flex items-center gap-4">
        {isGenerating && onStop ? (
          <button
            type="button"
            onClick={onStop}
            className="font-sans text-sm font-medium text-ink underline underline-offset-2 hover:text-primary"
          >
            Stop
          </button>
        ) : null}
        {!isGenerating && hasMessages && onRegenerate ? (
          <button
            type="button"
            onClick={onRegenerate}
            className="font-sans text-sm font-medium text-ink underline underline-offset-2 hover:text-primary"
          >
            Regenerate
          </button>
        ) : null}
        {hasMessages && onClear ? (
          <button
            type="button"
            onClick={onClear}
            className={cn(
              "font-sans text-sm font-medium text-muted underline underline-offset-2 hover:text-ink",
            )}
          >
            Clear
          </button>
        ) : null}
      </div>
    </footer>
  );
}
