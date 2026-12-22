"use client";

import { useSavedItems } from "@/components/saved-items-provider";
import type { Listing } from "@/lib/mock-data";

export function SaveButton({ listing }: { listing: Listing }) {
  const { isSaved, toggle } = useSavedItems();
  const saved = isSaved(listing.id);

  return (
    <button
      type="button"
      onClick={() => toggle(listing)}
      aria-pressed={saved}
      className="text-sm underline"
    >
      {saved ? "Saved" : "Save"}
    </button>
  );
}