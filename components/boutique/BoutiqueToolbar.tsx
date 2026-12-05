"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

type BoutiqueToolbarProps = {
  total: number;
  categories: { id: number; name: string; slug: string }[];
  activeCategory?: string;
};

export function BoutiqueToolbar({
  total,
  categories,
  activeCategory = "",
}: BoutiqueToolbarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const sort = searchParams.get("tri") ?? "nouveautes";

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash === "#boutique-search") {
      document.getElementById("boutique-search")?.focus();
    }
  }, []);

  const filters = [
    { slug: "", label: "Tout" },
    ...categories
      .filter((c) => c.slug !== "uncategorized")
      .map((c) => ({ slug: c.slug, label: c.name })),
  ];

  function pushParams(next: {
    q?: string;
    categorie?: string;
    tri?: string;
  }) {
    const params = new URLSearchParams();
    const q = next.q ?? query;
    const categorie =
      next.categorie !== undefined ? next.categorie : activeCategory;
    const tri = next.tri ?? sort;

    if (q.trim()) params.set("q", q.trim());
    if (categorie) params.set("categorie", categorie);
    if (tri && tri !== "nouveautes") params.set("tri", tri);
    const href = `/boutique${params.toString() ? `?${params}` : ""}`;
    router.push(href);
    router.refresh();
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    pushParams({ q: query });
  }

  return (
    <div className="space-y-8 border-b border-line pb-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-medium tracking-[0.24em] text-muted uppercase">
            Catalogue
          </p>
          <h1 className="mt-2 text-3xl font-medium tracking-[0.08em] text-ink uppercase sm:text-5xl">
            Boutique
          </h1>
          <p className="mt-3 text-sm text-muted">
            {total} article{total > 1 ? "s" : ""}
            {query.trim() ? ` · « ${query.trim()} »` : ""}
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="flex w-full max-w-md items-center border-b border-ink"
        >
          <input
            id="boutique-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un article"
            className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted"
            aria-label="Rechercher"
            autoComplete="off"
          />
          <button
            type="submit"
            className="px-2 text-[11px] font-medium tracking-[0.14em] uppercase"
          >
            OK
          </button>
        </form>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {filters.map((filter) => {
            const active =
              (!activeCategory && filter.slug === "") ||
              activeCategory === filter.slug;
            return (
              <button
                key={`${filter.slug}-${filter.label}`}
                type="button"
                onClick={() => pushParams({ categorie: filter.slug })}
                className={`text-[11px] tracking-[0.16em] uppercase transition ${
                  active
                    ? "font-semibold text-ink underline underline-offset-6"
                    : "text-muted hover:text-ink"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <label className="flex items-center gap-3 text-[11px] tracking-[0.14em] text-muted uppercase">
          Trier
          <select
            value={sort}
            onChange={(e) => pushParams({ tri: e.target.value })}
            className="border-none bg-transparent py-1 text-[11px] tracking-[0.12em] text-ink uppercase outline-none"
          >
            <option value="nouveautes">Nouveautés</option>
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
            <option value="nom">Nom</option>
          </select>
        </label>
      </div>
    </div>
  );
}
