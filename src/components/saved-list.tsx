"use client";

import Link from "next/link";
import { ListingCard } from "@/components/listing-card";
import { SaveButton } from "@/components/save-button";
import { useSavedItems } from "@/components/saved-items-provider";

export function SavedList() {
  const { items, clear } = useSavedItems();

  if (items.length === 0) {
    return (
      <div className="space-y-2">
        <p className="text-slate-500">Nothing saved yet.</p>
        <Link href="/" className="text-sm underline">
          Browse listings
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-600">{items.length} saved item(s)</p>
        <button type="button" onClick={clear} className="text-sm underline">
          Clear all
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((listing) => (
          <div key={listing.id} className="space-y-2">
            <ListingCard listing={listing} />
            <SaveButton listing={listing} />
          </div>
        ))}
      </div>
    </div>
  );
}