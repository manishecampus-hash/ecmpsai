"use client";

import { useId, type KeyboardEvent } from "react";

/** ARIA tab wiring shared by the programme and Q&A tabs: ids, roving focus and ← / → keys */
export function useTabs<T extends string>(ids: readonly T[], active: T, onChange: (id: T) => void) {
  const base = useId();
  return {
    panel: { id: `${base}-panel`, role: "tabpanel" as const, "aria-labelledby": `${base}-${active}` },
    tab: (id: T) => ({
      id: `${base}-${id}`,
      type: "button" as const,
      role: "tab" as const,
      "aria-selected": id === active,
      "aria-controls": `${base}-panel`,
      tabIndex: id === active ? 0 : -1,
      onClick: () => onChange(id),
      onKeyDown: (e: KeyboardEvent) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        const next = ids[(ids.indexOf(id) + (e.key === "ArrowRight" ? 1 : ids.length - 1)) % ids.length];
        onChange(next);
        document.getElementById(`${base}-${next}`)?.focus();
      },
    }),
  };
}
