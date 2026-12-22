/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
 
import { useState } from "react";
import { ListingCard } from "@/components/listing-card";
import type { Condition, Listing } from "@/lib/mock-data";
 
export function SellForm() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [condition, setCondition] = useState<Condition>("GOOD");
  const [drafts, setDrafts] = useState<Listing[]>([]);
 
  const preview: Listing = {
    id: "preview",
    title: title || "Your item title",
    price,
    category: "Books",
    condition,
    featured: false,
  };
  const isValid = title.trim().length >= 5 && price >= 50;
 
  // TODO: build the form, the preview and the drafts list
  return <ListingCard listing={preview} />;
}