interface ExampleLinksProps {
  onSelect: (prompt: string) => void;
}

const EXAMPLES = [
  "A pricing card with three tiers",
  "A login form with email and password",
  "A stats dashboard with four metric cards",
];

export function ExampleLinks({ onSelect }: ExampleLinksProps) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
      {EXAMPLES.map((example) => (
        <button
          key={example}
          type="button"
          onClick={() => onSelect(example)}
          className="underline underline-offset-2 transition-colors hover:text-ink"
        >
          {example}
        </button>
      ))}
    </div>
  );
}
