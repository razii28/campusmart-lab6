export type Condition = "NEW" | "LIKE_NEW" | "GOOD" | "FAIR";
 
export type Listing = {
  id: string;
  title: string;
  price: number;
  category: string;
  condition: Condition;
  featured: boolean;
};
 
export const CONDITION_LABELS: Record<Condition, string> = {
  NEW: "New",
  LIKE_NEW: "Like new",
  GOOD: "Good",
  FAIR: "Fair",
};
 
export const listings: Listing[] = [
  { id: "1", title: "Casio fx-991EX Calculator", price: 4500, category: "Electronics", 
condition: "GOOD", featured: false },
  { id: "2", title: "Introduction to Algorithms (CLRS)", price: 3500, category: "Books", 
condition: "LIKE_NEW", featured: true },
  { id: "3", title: "Logitech Wireless Mouse", price: 1800, category: "Electronics", 
condition: "GOOD", featured: false },
  { id: "4", title: "Discrete Mathematics by Rosen", price: 2200, category: "Books", 
condition: "FAIR", featured: false },
  { id: "5", title: "Study Table with Drawer", price: 6000, category: "Furniture", 
condition: "GOOD", featured: false },
  { id: "6", title: "Geometry Box Set", price: 600, category: "Stationery", condition: 
"LIKE_NEW", featured: false },
];
 
export function formatPrice(amount: number) {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}