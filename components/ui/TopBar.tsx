export function TopBar() {
  return (
    <header className="flex h-16 shrink-0 items-center border-b border-hairline bg-canvas px-6">
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold tracking-tight text-primary">
          Cursor
        </span>
        <span className="text-sm font-medium text-ink">Component Builder</span>
      </div>
    </header>
  );
}
