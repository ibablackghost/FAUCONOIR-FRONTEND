"use client";

import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

type SearchBarProps = {
  categories?: { id: number; name: string; slug: string }[];
  activeCategory?: string;
};

export function SearchBar({
  categories = [],
  activeCategory,
}: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  const pills = [
    { slug: "", label: "Tout" },
    ...categories
      .filter((c) => c.slug !== "uncategorized")
      .map((c) => ({ slug: c.slug, label: c.name })),
  ];

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (activeCategory) params.set("categorie", activeCategory);
    router.push(`/boutique${params.toString() ? `?${params}` : ""}`);
  }

  function goCategory(slug: string) {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (slug) params.set("categorie", slug);
    router.push(`/boutique${params.toString() ? `?${params}` : ""}`);
  }

  return (
    <div className="mb-10 space-y-5">
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-3 border-b border-ink pb-3"
      >
        <Search className="h-4 w-4 text-muted" strokeWidth={1.6} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          aria-label="Rechercher"
        />
      </form>

      {pills.length > 1 ? (
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {pills.map((pill) => {
            const active =
              (!activeCategory && pill.slug === "") ||
              activeCategory === pill.slug;
            return (
              <button
                key={`${pill.slug}-${pill.label}`}
                type="button"
                onClick={() => goCategory(pill.slug)}
                className={`text-[11px] tracking-[0.14em] uppercase ${
                  active
                    ? "font-semibold text-ink underline underline-offset-4"
                    : "text-muted hover:text-ink"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
