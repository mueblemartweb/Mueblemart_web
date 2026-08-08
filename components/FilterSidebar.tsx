"use client";

import { categories, materials } from "@/lib/mock-products";
import { formatMXN } from "@/lib/format";
import { ProductCategory, ProductMaterial } from "@/lib/types";

export const colorOptions = [
  { name: "Marrón", swatch: "#6b4226" },
  { name: "Beige", swatch: "#d8c3a5" },
  { name: "Azul", swatch: "#2f4a6b" },
  { name: "Gris", swatch: "#7a7a7a" },
  { name: "Blanco", swatch: "#f2ede3" },
  { name: "Dorado", swatch: "#c9a15a" },
];

export const PRICE_MIN = 0;
export const PRICE_MAX = 30000;

export interface Filters {
  categories: Set<ProductCategory>;
  materials: Set<ProductMaterial>;
  colors: Set<string>;
  maxPrice: number;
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
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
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
                {cat}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy-900">Precio</h3>
        <input
          type="range"
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={500}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-navy-800"
        />
        <div className="mt-1 flex justify-between text-xs text-navy-800/70">
          <span>{formatMXN(PRICE_MIN)}</span>
          <span>{formatMXN(filters.maxPrice)}</span>
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy-900">Material</h3>
        <ul className="space-y-2">
          {materials.map((mat) => (
            <li key={mat}>
              <label className="flex items-center gap-2 text-sm text-navy-800/80">
                <input
                  type="checkbox"
                  checked={filters.materials.has(mat)}
                  onChange={() =>
                    onChange({ ...filters, materials: toggle(filters.materials, mat) })
                  }
                  className="h-4 w-4 accent-navy-800"
                />
                {mat}
              </label>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold text-navy-900">Color</h3>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((c) => (
            <button
              key={c.name}
              type="button"
              title={c.name}
              onClick={() => onChange({ ...filters, colors: toggle(filters.colors, c.name) })}
              className={`h-7 w-7 rounded-full border-2 ${
                filters.colors.has(c.name) ? "border-copper-600" : "border-transparent"
              }`}
              style={{ background: c.swatch }}
            />
          ))}
        </div>
      </div>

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
