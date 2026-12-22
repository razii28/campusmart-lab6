"use client";

import Link from "next/link";
import { useSavedItems } from "@/components/saved-items-provider";

export function Navbar() {
  const { items } = useSavedItems();

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="text-lg font-bold text-slate-900">
          CampusMart
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="text-slate-600 hover:text-indigo-600">
            Listings
          </Link>
          <Link href="/saved" className="text-slate-600 hover:text-indigo-600">
            Saved ({items.length})
          </Link>
        </div>
      </div>
    </nav>
  );
}