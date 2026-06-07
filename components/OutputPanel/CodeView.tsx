import { Spinner } from "@/components/ui/Spinner";

interface CodeViewProps {
  code: string | null;
  highlightedHtml: string | null;
  isLoading?: boolean;
}

export function CodeView({ code, highlightedHtml, isLoading }: CodeViewProps) {
  if (!code && !isLoading) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-sm text-muted">
        Generated code will appear here.
      </div>
    );
  }

  if (isLoading || !highlightedHtml) {
    return (
      <div className="flex h-full flex-col gap-2 p-6">
        <div className="flex items-center gap-2 text-sm text-muted">
          <Spinner size="sm" />
          Highlighting code...
        </div>
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-4 animate-pulse rounded bg-hairline-soft"
              style={{ width: `${60 + (i % 3) * 15}%` }}
            />
          ))}
        </div>
        {code ? (
          <pre className="mt-4 overflow-auto font-mono text-xs text-body">
            <code>{code}</code>
          </pre>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className="h-full overflow-auto p-4 font-mono text-[13px] [&_pre]:!bg-transparent [&_pre]:!p-0"
      dangerouslySetInnerHTML={{ __html: highlightedHtml }}
    />
  );
}
