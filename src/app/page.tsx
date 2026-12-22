"use client";

import { useState } from "react";
import { ListingCard } from "@/components/listing-card";
import { listings } from "@/lib/mock-data";
import { ListingBrowser } from "@/components/listing-browser";
import { SellForm } from "@/components/sell-form";
import { StudyTip } from "@/components/study-tip";
import { Section } from "@/components/section";
import { SearchBox } from "@/components/search-box";
import { NewsletterForm } from "@/components/newsletter-form";

export default function HomePage() {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const featuredListings = listings.filter((item) => item.featured);
  const filteredListings = listings.filter((item) =>
    item.title.toLowerCase().includes(normalizedQuery)
  );

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6">
      <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
            Student Marketplace
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            CampusMart
          </h1>
          <p className="text-sm text-slate-500">
            Buy and sell textbooks, dorm essentials, and study gear across campus.
          </p>
        </div>

        <SearchBox value={query} onChange={setQuery} />
      </header>

      <StudyTip />

      {!normalizedQuery && featuredListings.length > 0 && (
        <Section title="Featured listings">
          <p className="text-sm text-slate-500">
            Top picks highlighted by sellers.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </Section>
      )}

      <Section
        title={
          normalizedQuery
            ? `Search results (${filteredListings.length})`
            : "Latest listings"
        }
      >
        <p className="text-sm text-slate-500">
          Fresh from your classmates.
        </p>
        <ListingBrowser listings={filteredListings} />
      </Section>

      <Section title="Sell an item">
        <p className="text-sm text-slate-500">
          Create a draft listing and preview how it looks to buyers.
        </p>
        <SellForm />
      </Section>

      <footer className="mt-12 border-t border-slate-200 pt-6">
        <h2 className="mb-2 text-lg font-semibold">Weekly Deals</h2>
        <NewsletterForm />
      </footer>
    </main>
  );
}