"use client";
import { useEffect, useState } from "react";
type Quote = { id: number; quote: string; author: string };
export function StudyTip() {
const [quote, setQuote] = useState<Quote | null>(null);
const [error, setError] = useState<string | null>(null);
const [reloadKey, setReloadKey] = useState(0);
  useEffect(() => {
const controller = new AbortController();
    fetch("https://dummyjson.com/quotes/random", { signal: controller.signal })
      .then((res) => {
if (!res.ok) throw new Error(`HTTP ${res.status}`);
return res.json() as Promise<Quote>;
      })
      .then(setQuote)
      .catch((err) => {
if (err.name !== "AbortError") setError("Could not load a tip.");
      });
return () => controller.abort(); // cancel if the component unmounts or reloadKey changes
  }, [reloadKey]);
if (error) return <p className="text-red-600">{error}</p>;
if (!quote) return <p className="text-slate-500">Loading tip…</p>;
return (
<figure className="rounded-lg bg-indigo-50 p-4 text-indigo-900">
<blockquote>“{quote.quote}”</blockquote>
<figcaption className="mt-2 text-sm">— {quote.author}</figcaption>
<button type="button" className="mt-2 text-sm underline" onClick={() => 
setReloadKey((k) => k + 1)}>
Another one
</button>
</figure>
  );
}