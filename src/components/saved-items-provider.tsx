"use client";

import { createContext, use, useEffect, useReducer } from "react";
import type { Listing } from "@/lib/mock-data";

type State = { items: Listing[] };

type Action =
  | { type: "toggle"; listing: Listing }
  | { type: "clear" }
  | { type: "hydrate"; items: Listing[] };

function savedReducer(state: State, action: Action): State {
  switch (action.type) {
    case "toggle": {
      const exists = state.items.some((i) => i.id === action.listing.id);
      return {
        items: exists
          ? state.items.filter((i) => i.id !== action.listing.id)
          : [...state.items, action.listing],
      };
    }
    case "clear":
      return { items: [] };
    case "hydrate":
      return { items: action.items };
  }
}

type SavedItemsContextValue = {
  items: Listing[];
  isSaved: (id: string) => boolean;
  toggle: (listing: Listing) => void;
  clear: () => void;
};

const SavedItemsContext = createContext<SavedItemsContextValue | null>(null);

const STORAGE_KEY = "campusmart:saved";

export function SavedItemsProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(savedReducer, { items: [] });

  // Load from localStorage once, on the client
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) dispatch({ type: "hydrate", items: JSON.parse(raw) as Listing[] });
  }, []);

  // Save whenever items change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const value: SavedItemsContextValue = {
    items: state.items,
    isSaved: (id) => state.items.some((i) => i.id === id),
    toggle: (listing) => dispatch({ type: "toggle", listing }),
    clear: () => dispatch({ type: "clear" }),
  };

  return <SavedItemsContext value={value}>{children}</SavedItemsContext>;
}

// A custom hook gives a friendly API and a helpful error
export function useSavedItems() {
  const ctx = use(SavedItemsContext);
  if (!ctx) throw new Error("useSavedItems must be used inside <SavedItemsProvider>");
  return ctx;
}