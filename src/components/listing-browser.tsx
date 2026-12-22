"use client";

import { useState } from "react";
import { ListingCard } from "@/components/listing-card";
import { SaveButton } from "@/components/save-button";
import { SavedCount } from "@/components/saved-count";
import { useDebounce } from "@/hooks/use-debounce";
import { useLocalStorage } from "@/hooks/use-local-storage";
import type { Listing } from "@/lib/mock-data";

export function ListingBrowser({ listings }: { listings: Listing[] }) {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [category, setCategory] = useLocalStorage("campusmart:category", "All");

  // Get unique categories from the listings automatically
  const categories = ["All", ...new Set(listings.map((l) => l.category))];

  const filtered = listings.filter((l) => {
    const matchesQuery = l.title
      .toLowerCase()
      .includes(debouncedQuery.toLowerCase());
    const matchesCategory = category === "All" || l.category === category;
    return matchesQuery && matchesCategory;
  });

  const isSearching = query !== debouncedQuery;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search listings..."
          aria-label="Search listings"
          className="w-full max-w-sm rounded-md border px-3 py-2"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filter by category"
          className="rounded-md border px-3 py-2"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <SavedCount />
      </div>

      {isSearching && (
        <p className="text-sm text-slate-500">Searching...</p>
      )}

      {!isSearching && filtered.length === 0 && (
        <p className="text-slate-500">
          No listings match “{debouncedQuery}”.
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((listing) => (
          <div key={listing.id} className="space-y-2">
            <ListingCard listing={listing} />
            <SaveButton listing={listing} />
          </div>
        ))}
      </div>
    </div>
  );
}