import { useState, type FormEvent } from 'react';
import SearchIcon from './SearchIcon';

export default function SearchBox({
  onSearch,
  autoFocus = false,
  className = '',
}: {
  onSearch: (query: string) => void;
  autoFocus?: boolean;
  className?: string;
}) {
  const [query, setQuery] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    onSearch(value);
    setQuery('');
  };

  return (
    <form role="search" onSubmit={handleSubmit} className={`relative ${className}`}>
      <label htmlFor="menu-search" className="sr-only">
        Search
      </label>
      <span className="text-brand-gold pointer-events-none absolute top-1/2 left-4 -translate-y-1/2">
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
        className="focus:border-brand-gold h-12 w-full rounded-none border border-white/15 bg-white/5 pr-24 pl-12 text-[15px] text-white transition-colors outline-none placeholder:text-white/50 focus:bg-white/10 [&::-webkit-search-cancel-button]:hidden"
      />
      <button
        type="submit"
        className="bg-brand-gold absolute top-1/2 right-1.5 h-9 -translate-y-1/2 px-4 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[#173c70]"
      >
        Search
      </button>
    </form>
  );
}
