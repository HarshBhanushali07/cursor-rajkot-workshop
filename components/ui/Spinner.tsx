import { cn } from "@/lib/cn";

interface SpinnerProps {
  className?: string;
  size?: "sm" | "md";
}

export function Spinner({ className, size = "md" }: SpinnerProps) {
  const sizeClass = size === "sm" ? "h-4 w-4 border-2" : "h-5 w-5 border-2";

  return (
    <span
      className={cn(
        "inline-block animate-spin rounded-full border-hairline-strong border-t-primary",
        sizeClass,
        className,
      )}
      role="status"
      aria-label="Loading"
    />
  );
}
