import { useState, type FormEvent } from "react";
import SearchIcon from "./SearchIcon";

export default function SearchBox({
  onSearch,
  autoFocus = false,
  className = "",
}: {
  onSearch: (query: string) => void;
  autoFocus?: boolean;
  className?: string;
}) {
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    onSearch(value);
    setQuery("");
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={`relative ${className}`}>
      <label htmlFor="menu-search" className="sr-only">Search</label>
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold">
        <SearchIcon />
      </span>
      <input
        id="menu-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        autoFocus={autoFocus}
        autoComplete="off"
        enterKeyHint="search"
        placeholder="Search projects, pages…"
        className="h-12 w-full rounded-none border border-white/15 bg-white/5 pl-12 pr-24 text-[15px] text-white outline-none transition-colors placeholder:text-white/50 focus:border-brand-gold focus:bg-white/10 [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        className="absolute right-1.5 top-1/2 h-9 -translate-y-1/2 bg-brand-gold px-4 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[#173c70]"
      >
        Search
      </button>
    </form>
  );
}
