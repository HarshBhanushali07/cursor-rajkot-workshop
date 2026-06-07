import { cn } from "@/lib/cn";
import type { TabView } from "@/types";

interface TabBarProps {
  activeTab: TabView;
  onChange: (tab: TabView) => void;
}

const TABS: { id: TabView; label: string }[] = [
  { id: "preview", label: "Preview" },
  { id: "code", label: "Code" },
];

export function TabBar({ activeTab, onChange }: TabBarProps) {
  return (
    <div className="flex shrink-0 border-b border-hairline">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={cn(
            "px-4 py-3 text-sm font-medium transition-colors",
            activeTab === tab.id
              ? "border-b-2 border-primary text-ink"
              : "text-muted hover:text-ink",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
