import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

interface ErrorBannerProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorBanner({ message, onRetry, className }: ErrorBannerProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border border-error/20 bg-surface-card px-4 py-3 text-sm text-error",
        className,
      )}
      role="alert"
    >
      <div className="flex items-center gap-2">
        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
        <span>{message}</span>
      </div>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="shrink-0 text-sm font-medium text-ink underline underline-offset-2 hover:text-primary"
        >
          Retry
        </button>
      ) : null}
    </div>
  );
}
