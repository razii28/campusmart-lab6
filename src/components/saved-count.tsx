"use client";

import { useSavedItems } from "@/components/saved-items-provider";

export function SavedCount() {
  const { items, clear } = useSavedItems();
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="flex items-center gap-3 text-sm">
      <span>
        Saved: {items.length} ({total})
      </span>
      {items.length > 0 && (
        <button type="button" onClick={clear} className="underline">
          Clear
        </button>
      )}
    </div>
  );
}