"use client";

import { Toaster } from "sonner";

export function ToasterProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: "var(--color-surface-card)",
          color: "var(--color-ink)",
          border: "1px solid var(--color-hairline)",
        },
      }}
    />
  );
}
