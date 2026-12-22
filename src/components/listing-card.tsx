import { CONDITION_LABELS, formatPrice, type Listing } from "@/lib/mock-data";
 
type ListingCardProps = {
  listing: Listing;
};
 
export function ListingCard({ listing }: ListingCardProps) {
  return (
    <article className="rounded-xl border border-slate-200 p-4 shadow-sm">
      {listing.featured && (
        <span className="rounded-full bg-amber-300 px-2 py-0.5 text-xs font
semibold">Featured</span>
      )}
      <h3 className="mt-2 font-semibold">{listing.title}</h3>
      <p className="text-lg font-bold text-indigo-600">{formatPrice(listing.price)}</p>
      <p className="text-sm text-slate-500">
        {listing.category} · {CONDITION_LABELS[listing.condition]}
      </p>
    </article>
  );
}