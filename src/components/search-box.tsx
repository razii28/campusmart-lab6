import { useEffect, useRef } from "react";
 
export function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => 
void }) {
  const inputRef = useRef<HTMLInputElement>(null);
 
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown); // cleanup!
  }, []);
 
  return (
    <input
      ref={inputRef}
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder='Search… (press "/")'
      aria-label="Search listings"
      className="w-full max-w-sm rounded-md border px-3 py-2"
    />
  );
}