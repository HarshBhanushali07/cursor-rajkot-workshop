import { Spinner } from "@/components/ui/Spinner";
import { cn } from "@/lib/cn";

interface GenerateButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export function GenerateButton({
  onClick,
  disabled,
  isLoading,
}: GenerateButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-[18px] text-sm font-medium text-on-primary transition-colors",
        "hover:bg-primary-active disabled:cursor-not-allowed disabled:opacity-50",
      )}
    >
      {isLoading ? <Spinner size="sm" className="border-on-primary/30 border-t-on-primary" /> : null}
      {isLoading ? "Generating" : "Generate"}
    </button>
  );
}
