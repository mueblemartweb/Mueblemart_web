"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { formatMXN, formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { categoryLabel } from "@/lib/products";
import { PlaceholderImage } from "./PlaceholderImage";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group flex flex-col">
      <Link
        href={`/productos/${product.slug}`}
        className="relative block aspect-4/3 overflow-hidden bg-cream-200"
      >
        {product.images[0] ? (
          <img
            src={product.images[0].url}
            alt={product.images[0].alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <PlaceholderImage
            alt={product.title}
            className="h-full w-full transition-transform duration-300 group-hover:scale-105"
          />
        )}
        {!product.available && (
          <span className="absolute left-2 top-2 bg-navy-800 px-2 py-1 text-xs text-white">
            Agotado
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            addItem(product);
          }}
          disabled={!product.available}
          className="absolute inset-x-0 bottom-0 translate-y-full bg-navy-800 py-2 text-center text-sm text-white transition-transform duration-200 group-hover:translate-y-0 disabled:cursor-not-allowed disabled:bg-navy-700/70"
        >
          {product.available ? "Añadir al Carrito" : "Agotado"}
        </button>
      </Link>
      <div className="mt-3 space-y-1">
        <p className="text-xs tracking-wide text-copper-600 uppercase">
          {categoryLabel(product.category)}
        </p>
        <Link href={`/productos/${product.slug}`}>
          <h3 className="font-medium text-navy-900 hover:underline">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center gap-2">
          <p className="font-medium text-navy-800">{formatPrice(product.price)}</p>
          {product.compareAtPrice && (
            <p className="text-sm text-navy-700/50 line-through">
              {formatMXN(product.compareAtPrice)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
