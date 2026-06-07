import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/cn";

interface CopyButtonProps {
  onCopy: () => void;
  copied: boolean;
  disabled?: boolean;
}

export function CopyButton({ onCopy, copied, disabled }: CopyButtonProps) {
  return (
    <button
      type="button"
      onClick={onCopy}
      disabled={disabled}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-hairline-strong bg-surface-card px-3 py-1.5 text-sm font-medium text-ink transition-colors",
        "hover:border-hairline hover:bg-canvas-soft disabled:cursor-not-allowed disabled:opacity-50",
      )}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-success" aria-hidden />
          Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden />
          Copy
        </>
      )}
    </button>
  );
}
