"use client";

import { formatMXN } from "@/lib/format";
import { categoryLabel } from "@/lib/products";

export const DEFAULT_MAX_PRICE = 30000;

export interface Filters {
  categories: Set<string>;
  maxPrice: number | null;
  onlyAvailable: boolean;
}

function toggle<T>(set: Set<T>, value: T) {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

export function FilterSidebar({
  filters,
  onChange,
  categories,
  maxPrice,
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
  categories: string[];
  maxPrice: number;
}) {
  return (
    <aside className="w-full shrink-0 space-y-8 lg:w-64">
      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy-900">Categoría</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <label className="flex items-center gap-2 text-sm text-navy-800/80">
                <input
                  type="checkbox"
                  checked={filters.categories.has(cat)}
                  onChange={() =>
                    onChange({ ...filters, categories: toggle(filters.categories, cat) })
                  }
                  className="h-4 w-4 accent-navy-800"
                />
                {categoryLabel(cat)}
              </label>
            </li>
          ))}
        </ul>
      </div>

      {maxPrice > 0 && (
      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy-900">Precio</h3>
        <input
          type="range"
          min={0}
          max={maxPrice}
          step={500}
          value={filters.maxPrice ?? maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-navy-800"
        />
        <div className="mt-1 flex justify-between text-xs text-navy-800/70">
          <span>{formatMXN(0)}</span>
          <span>{formatMXN(filters.maxPrice ?? maxPrice)}</span>
        </div>
      </div>
      )}

      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy-900">Disponibilidad</h3>
        <label className="flex items-center gap-2 text-sm text-navy-800/80">
          <input
            type="checkbox"
            checked={filters.onlyAvailable}
            onChange={() => onChange({ ...filters, onlyAvailable: !filters.onlyAvailable })}
            className="h-4 w-4 accent-navy-800"
          />
          Solo disponibles
        </label>
      </div>
    </aside>
  );
}
