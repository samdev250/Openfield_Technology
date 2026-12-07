"use client";

import { ArrowRight, Layers, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ActionLink } from "@/components/ui/Button";
import type { ProductStatus } from "@/types/domain";

export interface PublicProductItem {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  status: ProductStatus;
  features: string[];
}

const STATUS_FILTERS: { value: "all" | ProductStatus; label: string }[] = [
  { value: "all", label: "All Statuses" },
  { value: "available", label: "Available" },
  { value: "in_development", label: "In Development" },
  { value: "concept", label: "Concept" },
  { value: "discontinued", label: "Discontinued" },
];

const STATUS_BADGE: Record<ProductStatus, { label: string; classes: string }> = {
  concept: {
    label: "Concept",
    classes: "border-of-navy/20 bg-of-light text-of-navy",
  },
  in_development: {
    label: "In Development",
    classes: "border-of-blue/30 bg-of-blue/10 text-of-blue",
  },
  available: {
    label: "Available",
    classes: "border-of-green/30 bg-of-green/10 text-of-green",
  },
  discontinued: {
    label: "Discontinued",
    classes: "border-of-navy/20 bg-of-light text-of-navy/75",
  },
};

export function SolutionsCatalogueClient({
  initialProducts,
}: {
  initialProducts: PublicProductItem[];
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ProductStatus>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialProducts.filter((product) => {
      const matchesStatus =
        statusFilter === "all" || product.status === statusFilter;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.short_description.toLowerCase().includes(q) ||
        product.features.some((f) => f.toLowerCase().includes(q));
      return matchesStatus && matchesQuery;
    });
  }, [initialProducts, query, statusFilter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-of-navy/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-of-navy/50"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search solutions or capabilities..."
            aria-label="Search solutions"
            className="h-10 w-full rounded-lg border border-of-navy/15 bg-of-light/60 pl-10 pr-4 text-sm text-of-navy placeholder:text-of-navy/50 focus:border-of-blue focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {STATUS_FILTERS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setStatusFilter(opt.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                statusFilter === opt.value
                  ? "bg-of-navy text-white"
                  : "bg-of-light text-of-navy hover:bg-of-navy/10"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const badge = STATUS_BADGE[product.status] ?? STATUS_BADGE.concept;
            return (
              <article
                key={product.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-of-navy/10 bg-white p-7 shadow-sm"
              >
                <div>
                  <span
                    className={`inline-flex border px-2.5 py-1 font-mono text-[11px] font-semibold ${badge.classes}`}
                  >
                    {badge.label}
                  </span>
                  <h2 className="mt-4 font-display text-xl font-bold text-of-navy">
                    {product.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-of-navy/75">
                    {product.short_description}
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-of-navy/10">
                  <Link
                    href={`/solutions/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-of-blue hover:underline"
                  >
                    View product details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-of-navy/12 bg-white p-10 text-center shadow-sm">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-of-navy text-white">
            <Layers className="h-6 w-6 text-of-gold" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold text-of-navy">
            {initialProducts.length === 0
              ? "Solutions Catalogue Ready for Publication"
              : "No Solutions Match Your Filter"}
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-of-navy/75">
            {initialProducts.length === 0
              ? "No fabricated products are listed here. Once proprietary products are approved and published via the Supabase-backed admin portal, they will render here with category filtering, features, and availability statuses."
              : "Try clearing your search input or switching the status filter."}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ActionLink
              href="/contact?category=enterprise_solution"
              variant="primary"
            >
              Inquire About Custom Solutions
            </ActionLink>
            <ActionLink href="/services" variant="outline-dark">
              Explore Service Divisions
            </ActionLink>
          </div>
        </div>
      )}
    </div>
  );
}
