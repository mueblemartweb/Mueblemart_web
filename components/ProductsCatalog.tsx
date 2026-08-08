"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { products } from "@/lib/mock-products";
import { ProductCategory, ProductMaterial } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { FilterSidebar, Filters, PRICE_MAX } from "./FilterSidebar";

type SortOption = "relevancia" | "az" | "precio-asc" | "precio-desc";

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  const categoria = searchParams.get("categoria");
  const query = (searchParams.get("q") ?? "").toLowerCase();

  return <CatalogView key={categoria ?? "all"} categoria={categoria} query={query} />;
}

function CatalogView({
  categoria,
  query,
}: {
  categoria: string | null;
  query: string;
}) {
  const initialCategory = categoria as ProductCategory | null;

  const [filters, setFilters] = useState<Filters>({
    categories: new Set(initialCategory ? [initialCategory] : []),
    materials: new Set<ProductMaterial>(),
    colors: new Set<string>(),
    maxPrice: PRICE_MAX,
    onlyAvailable: false,
  });
  const [sort, setSort] = useState<SortOption>("relevancia");

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (filters.categories.size > 0 && !filters.categories.has(p.category)) return false;
      if (filters.materials.size > 0 && !filters.materials.has(p.material)) return false;
      if (
        filters.colors.size > 0 &&
        ![...filters.colors].some((c) => p.colorName.toLowerCase().includes(c.toLowerCase()))
      )
        return false;
      if (p.price > filters.maxPrice) return false;
      if (filters.onlyAvailable && !p.available) return false;
      if (query && !p.title.toLowerCase().includes(query)) return false;
      return true;
    });

    list = [...list];
    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "precio-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "precio-desc") list.sort((a, b) => b.price - a.price);

    return list;
  }, [filters, sort, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {filters.categories.size > 0 && (
        <Link
          href="/#colecciones"
          className="mb-6 inline-flex items-center gap-2 text-sm text-copper-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Otras colecciones
        </Link>
      )}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-navy-800/70">{filtered.length} productos</p>
        <label className="flex items-center gap-2 text-sm text-navy-800">
          Ordenar por:
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="border border-navy-100 px-2 py-1 text-sm"
          >
            <option value="relevancia">Relevancia</option>
            <option value="az">Alfabéticamente, A-Z</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
          </select>
        </label>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <FilterSidebar filters={filters} onChange={setFilters} />

        <div className="flex-1">
          {filtered.length === 0 ? (
            <p className="py-16 text-center text-sm text-navy-800/60">
              No encontramos productos con esos filtros.
            </p>
          ) : (
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
