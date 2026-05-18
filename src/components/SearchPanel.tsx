"use client";

import { Search } from "lucide-react";

type SearchPanelProps = {
  query: string;
  onQueryChange: (query: string) => void;
};

export function SearchPanel({ query, onQueryChange }: SearchPanelProps) {
  return (
    <section aria-labelledby="search-heading" className="space-y-3">
      <div>
        <h2
          id="search-heading"
          className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-100/80"
        >
          Search
        </h2>
        <p className="mt-1 text-sm leading-6 text-slate-400">
          Find a jurisdiction or regulation name.
        </p>
      </div>
      <label className="relative block">
        <span className="sr-only">Search by country or regulation name</span>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search country or regulation"
          className="h-11 w-full rounded-md border border-white/10 bg-white/[0.06] pl-10 pr-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70 focus:bg-white/[0.09] focus:ring-2 focus:ring-cyan-400/20"
        />
      </label>
    </section>
  );
}
