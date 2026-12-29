"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, products, type CategorySlug, type Product } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { whatsappLink } from "@/lib/business";
import { cn } from "@/lib/cn";

type Sort = "recommended" | "price-asc" | "price-desc" | "name";

const sortLabels: Record<Sort, string> = {
  recommended: "Recommended",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Name A–Z",
};

function matches(product: Product, query: string) {
  if (!query) return true;
  const haystack = [
    product.name,
    product.brand,
    product.tagline,
    product.description,
    ...product.highlights,
    ...product.specs.map((spec) => `${spec.label} ${spec.value}`),
    categories.find((category) => category.slug === product.category)?.name ?? "",
  ]
    .join(" ")
    .toLowerCase();

  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

export function ProductCatalogue({ initialCategory }: { initialCategory?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategorySlug | "all">(
    (categories.some((item) => item.slug === initialCategory) ? initialCategory : "all") as
      | CategorySlug
      | "all",
  );
  const [sort, setSort] = useState<Sort>("recommended");

  // Keep the filter shareable: the URL stays in step with the visible state.
  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") params.delete("category");
    else params.set("category", category);

    const next = params.toString();
    router.replace(next ? `/products?${next}` : "/products", { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category]);

  const filtered = useMemo(() => {
    const result = products.filter(
      (product) => (category === "all" || product.category === category) && matches(product, query),
    );

    switch (sort) {
      case "price-asc":
        return [...result].sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
      case "price-desc":
        return [...result].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
      case "name":
        return [...result].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return result;
    }
  }, [category, query, sort]);

  const activeCategory = categories.find((item) => item.slug === category);
  const hasFilters = query.length > 0 || category !== "all";

  return (
    <div>
      <div className="border-y border-ink-100 bg-paper-50/70">
        <div className="shell py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative flex w-full items-center lg:max-w-[360px]">
              <Search className="pointer-events-none absolute left-0 h-4 w-4 text-ink-300" aria-hidden="true" />
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search laptops, printers, drives…"
                className="w-full border-b border-ink-200 bg-transparent py-2.5 pl-7 pr-8 text-[14px] text-ink placeholder:text-ink-300 focus:border-ink focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-0 p-1 text-ink-400 hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>

            <div className="flex items-center justify-between gap-4">
              <p className="text-[12.5px] text-ink-400" aria-live="polite">
                {filtered.length} {filtered.length === 1 ? "product" : "products"}
                {activeCategory ? ` in ${activeCategory.name}` : ""}
              </p>
              <label className="flex items-center gap-2 text-[12.5px] text-ink-500">
                <SlidersHorizontal className="h-3.5 w-3.5 text-ink-300" aria-hidden="true" />
                <span className="sr-only">Sort products</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as Sort)}
                  className="border border-ink-200 bg-white px-2.5 py-1.5 text-[12.5px] text-ink focus:border-ink focus:outline-none"
                >
                  {(Object.keys(sortLabels) as Sort[]).map((value) => (
                    <option key={value} value={value}>
                      {sortLabels[value]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 no-scrollbar sm:mx-0 sm:flex-wrap sm:px-0">
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={cn(
                "shrink-0 border px-3.5 py-1.5 text-[12.5px] transition-colors",
                category === "all"
                  ? "border-ink bg-ink text-white"
                  : "border-ink-200 bg-white text-ink-500 hover:border-ink-400 hover:text-ink",
              )}
            >
              All products
            </button>
            {categories.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setCategory(item.slug)}
                aria-pressed={category === item.slug}
                className={cn(
                  "shrink-0 border px-3.5 py-1.5 text-[12.5px] transition-colors",
                  category === item.slug
                    ? "border-ink bg-ink text-white"
                    : "border-ink-200 bg-white text-ink-500 hover:border-ink-400 hover:text-ink",
                )}
              >
                {item.shortName}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="shell py-12 lg:py-16">
        {filtered.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {filtered.map((product, index) => (
              <ProductCard key={product.slug} product={product} priority={index < 3} />
            ))}
          </div>
        ) : (
          <div className="border border-ink-100 bg-white px-6 py-16 text-center">
            <h3 className="font-display text-[22px] tracking-[-0.02em]">Nothing matched that search</h3>
            <p className="mx-auto mt-3 max-w-md text-[14px] leading-relaxed text-ink-500">
              Try a brand, a category or a simpler term. If you already know the model you need, our
              team can check stock and price for you directly.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("all");
                  }}
                  className="btn-ghost"
                >
                  Clear filters
                </button>
              )}
              <a
                href={whatsappLink(
                  `Hello Dove Computers, I am looking for ${
                    query || "a product"
                  }. Could you please share more information about the price and availability?`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                Ask about stock
              </a>
            </div>
          </div>
        )}

        <p className="mt-10 max-w-2xl text-[12.5px] leading-relaxed text-ink-400">
          Prices are those published by Dove Computers and are shown in Kenyan Shillings. Stock moves
          quickly in the shop, so confirm price and availability by WhatsApp or phone before you travel.
        </p>
      </div>
    </div>
  );
}
