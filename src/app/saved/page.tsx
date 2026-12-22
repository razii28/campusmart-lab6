import { SavedList } from "@/components/saved-list";

export default function SavedPage() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 p-6">
      <h1 className="text-2xl font-bold">Saved Items</h1>
      <SavedList />
    </main>
  );
}