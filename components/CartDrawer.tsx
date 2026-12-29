"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatMXN, formatPrice } from "@/lib/format";
import { PlaceholderImage } from "./PlaceholderImage";
import { CloseIcon, MinusIcon, PlusIcon } from "./icons";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, subtotal } = useCart();

  return (
    <>
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-40 bg-navy-950/40 transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-navy-100 px-6 py-5">
          <h2 className="font-serif text-xl text-navy-900">Tu Carrito</h2>
          <button onClick={closeCart} aria-label="Cerrar carrito" className="text-navy-800">
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <p className="py-10 text-center text-sm text-navy-800/60">
              Tu carrito está vacío.
            </p>
          ) : (
            <ul className="divide-y divide-navy-100">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-4 py-5">
                  <Link
                    href={`/productos/${item.slug}`}
                    onClick={closeCart}
                    className="h-16 w-16 shrink-0"
                  >
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <PlaceholderImage alt={item.title} className="h-full w-full" />
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/productos/${item.slug}`}
                        onClick={closeCart}
                        className="text-sm font-medium text-navy-900 hover:underline"
                      >
                        {item.title}
                      </Link>
                      <button
                        onClick={() => removeItem(item.productId)}
                        aria-label={`Quitar ${item.title}`}
                        className="text-navy-800/40 hover:text-copper-600"
                      >
                        <CloseIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-navy-800">{formatPrice(item.price)}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <button
                        onClick={() => updateQty(item.productId, item.qty - 1)}
                        aria-label="Disminuir cantidad"
                        className="flex h-7 w-7 items-center justify-center border border-navy-100 text-navy-800 hover:border-navy-800"
                      >
                        <MinusIcon className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.productId, item.qty + 1)}
                        aria-label="Aumentar cantidad"
                        className="flex h-7 w-7 items-center justify-center border border-navy-100 text-navy-800 hover:border-navy-800"
                      >
                        <PlusIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-navy-100 px-6 py-5">
          <div className="mb-4 flex items-center justify-between text-base font-medium text-navy-900">
            <span>Subtotal:</span>
            <span>{subtotal > 0 ? formatMXN(subtotal) : "Por confirmar"}</span>
          </div>
          <Link
            href="/checkout"
            onClick={closeCart}
            aria-disabled={items.length === 0}
            className={`block w-full bg-navy-800 py-3 text-center text-sm font-medium text-white transition hover:bg-navy-900 ${
              items.length === 0 ? "pointer-events-none opacity-50" : ""
            }`}
          >
            Cotizar por WhatsApp
          </Link>
          <button
            onClick={closeCart}
            className="mt-3 w-full text-center text-sm text-navy-800 underline underline-offset-2"
          >
            Continuar Comprando
          </button>
        </div>
      </aside>
    </>
  );
}
