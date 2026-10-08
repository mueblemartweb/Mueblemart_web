"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Product } from "@/lib/types";
import { getAllProducts } from "@/lib/shopify-products";
import { ProductCard } from "./ProductCard";
import { FilterSidebar, Filters, DEFAULT_MAX_PRICE } from "./FilterSidebar";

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
  const [products, setProducts] = useState<Product[] | null>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getAllProducts()
      .then((data) => {
        if (!cancelled) setProducts(data);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const computedMaxPrice = useMemo(() => {
    if (!products || products.length === 0) return DEFAULT_MAX_PRICE;
    return Math.max(...products.map((p) => p.price));
  }, [products]);

  const [filters, setFilters] = useState<Filters>({
    categories: new Set(categoria ? [categoria] : []),
    maxPrice: null,
    onlyAvailable: false,
  });
  const effectiveMaxPrice = filters.maxPrice ?? computedMaxPrice;
  const [sort, setSort] = useState<SortOption>("relevancia");

  const categories = useMemo(() => {
    if (!products) return [];
    return [...new Set(products.map((p) => p.category))].sort();
  }, [products]);

  const filtered = useMemo(() => {
    if (!products) return [];
    let list = products.filter((p) => {
      if (filters.categories.size > 0 && !filters.categories.has(p.category)) return false;
      if (p.price > effectiveMaxPrice) return false;
      if (filters.onlyAvailable && !p.available) return false;
      if (query && !p.title.toLowerCase().includes(query)) return false;
      return true;
    });

    list = [...list];
    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "precio-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "precio-desc") list.sort((a, b) => b.price - a.price);

    return list;
  }, [products, filters, effectiveMaxPrice, sort, query]);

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
        <p className="text-sm text-navy-800/70">
          {products === null ? "Cargando…" : `${filtered.length} productos`}
        </p>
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

      {loadError ? (
        <p className="py-16 text-center text-sm text-navy-800/60">
          No pudimos cargar el catálogo. Intenta de nuevo en unos momentos.
        </p>
      ) : (
        <div className="flex flex-col gap-8 lg:flex-row">
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            categories={categories}
            maxPrice={computedMaxPrice}
          />

          <div className="flex-1">
            {products === null ? (
              <p className="py-16 text-center text-sm text-navy-800/60">
                Cargando productos…
              </p>
            ) : filtered.length === 0 ? (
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
      )}
    </div>
  );
}
