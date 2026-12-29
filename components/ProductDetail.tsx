"use client";

import { useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { Product } from "@/lib/types";
import { formatMXN, formatPrice } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { getProductReviews } from "@/lib/reviews";
import { PlaceholderImage } from "./PlaceholderImage";
import { ProductCard } from "./ProductCard";
import { CartIconSvg, MinusIcon, PlusIcon } from "./icons";

type Tab = "especificaciones" | "relacionados" | "opiniones";

export function ProductDetail({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<Tab>("especificaciones");

  const image = product.images[activeImage] ?? product.images[0] ?? null;
  const reviews = getProductReviews(product.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-navy-800/60">
        <Link href="/" className="hover:text-copper-600">
          Inicio
        </Link>{" "}
        /{" "}
        <Link href="/productos" className="hover:text-copper-600">
          Productos
        </Link>{" "}
        / <span className="text-navy-800">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="aspect-4/3 overflow-hidden">
            {image ? (
              <img
                src={image.url}
                alt={image.alt}
                className="h-full w-full object-cover"
              />
            ) : (
              <PlaceholderImage alt={product.title} className="h-full w-full" />
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-16 w-16 overflow-hidden border-2 ${
                    i === activeImage ? "border-copper-600" : "border-transparent"
                  }`}
                >
                  <img src={img.url} alt={img.alt} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="font-serif text-3xl text-navy-900">{product.title}</h1>
          <div className="mt-2 flex items-center gap-3">
            <p className="text-xl font-medium text-navy-800">{formatPrice(product.price)}</p>
            {product.compareAtPrice && (
              <p className="text-navy-800/50 line-through">{formatMXN(product.compareAtPrice)}</p>
            )}
          </div>

          <p className="mt-3 text-sm font-medium">
            {product.available ? (
              <span className="text-green-700">Disponible</span>
            ) : (
              <span className="text-copper-600">Agotado</span>
            )}
          </p>

          <p className="mt-6 max-w-prose text-sm leading-relaxed text-navy-800/80">
            {product.description}
          </p>

          <div className="mt-8">
            <label className="mb-2 block text-sm font-medium text-navy-900">Cantidad</label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-9 w-9 items-center justify-center border border-navy-100 text-navy-800 hover:border-navy-800"
                aria-label="Disminuir cantidad"
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <span className="w-8 text-center">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="flex h-9 w-9 items-center justify-center border border-navy-100 text-navy-800 hover:border-navy-800"
                aria-label="Aumentar cantidad"
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            onClick={() => addItem(product, qty)}
            disabled={!product.available}
            className="group mt-6 flex w-full items-center justify-center gap-2 bg-copper-600 py-3.5 text-sm font-semibold tracking-wide text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-700 hover:shadow-xl active:translate-y-0 active:scale-[0.98] disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-navy-700/40 disabled:shadow-none"
          >
            <CartIconSvg className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
            {product.available ? "Agregar al Carrito" : "Agotado"}
          </button>
        </div>
      </div>

      <div className="mt-16">
        <div className="flex gap-8 border-b border-navy-100">
          {(
            [
              ["especificaciones", "Especificaciones"],
              ["relacionados", "Productos Relacionados"],
              ["opiniones", `Opiniones de Clientes (${reviews.length})`],
            ] as [Tab, string][]
          ).map(([value, label]) => (
            <button
              key={value}
              onClick={() => setTab(value)}
              className={`-mb-px border-b-2 px-1 py-3 text-sm font-medium ${
                tab === value
                  ? "border-navy-800 text-navy-900"
                  : "border-transparent text-navy-800/50 hover:text-navy-800"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="py-8">
          {tab === "especificaciones" && (
            <dl className="grid max-w-xl grid-cols-[max-content_1fr] gap-x-6 gap-y-2 text-sm">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="contents">
                  <dt className="font-medium text-navy-900">{key}:</dt>
                  <dd className="text-navy-800/80">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {tab === "relacionados" && (
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {related.length === 0 ? (
                <p className="text-sm text-navy-800/60">No hay productos relacionados por ahora.</p>
              ) : (
                related.map((p) => <ProductCard key={p.id} product={p} />)
              )}
            </div>
          )}

          {tab === "opiniones" && (
            <div className="relative overflow-hidden">
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent" />
              <div className="group flex w-max gap-6">
                <div className="marquee-track flex w-max gap-6 group-hover:[animation-play-state:paused]">
                  {[...reviews, ...reviews].map((review, i) => (
                    <article
                      key={i}
                      className="w-[300px] shrink-0 border border-navy-100 bg-white p-6 shadow-sm"
                    >
                      <div className="flex items-center gap-1 text-copper-600">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star
                            key={s}
                            className={`h-3.5 w-3.5 ${
                              s < review.rating ? "fill-current" : "fill-none text-navy-100"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-navy-800/80">
                        {review.text}
                      </p>
                      <p className="mt-3 text-xs font-medium text-navy-900">{review.name}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
