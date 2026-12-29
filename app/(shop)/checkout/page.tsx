"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";

// Sin Shopify: la cotización se pide por WhatsApp con los modelos del carrito.
// Número ya publicado en el sitio (components/home/Sections.tsx).
const WHATSAPP = "524881000000";

export default function CheckoutPage() {
  const { items, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-2xl text-navy-900">Tu carrito está vacío</h1>
        <p className="mt-4 text-sm leading-relaxed text-navy-800/70">
          Agrega productos a tu carrito antes de pedir tu cotización.
        </p>
        <Link
          href="/productos"
          className="mt-8 inline-block bg-navy-800 px-6 py-3 text-sm font-medium text-white hover:bg-navy-900"
        >
          Ver Catálogo
        </Link>
      </div>
    );
  }

  const lines = items.map((i) => `• ${i.title} x${i.qty}`);
  const text = encodeURIComponent(
    `Hola MuebleMart, quiero cotizar:\n${lines.join("\n")}`
  );

  return (
    <div className="mx-auto max-w-xl px-4 py-20 sm:px-6 lg:px-8">
      <h1 className="text-center font-serif text-2xl text-navy-900">
        Cotiza tu pedido
      </h1>
      <ul className="mt-8 divide-y divide-navy-100 border-y border-navy-100">
        {items.map((item) => (
          <li key={item.productId} className="flex justify-between py-4 text-sm">
            <span className="text-navy-900">
              {item.title} <span className="text-navy-800/60">x{item.qty}</span>
            </span>
            <span className="text-navy-800">{formatPrice(item.price)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex justify-between text-base font-medium text-navy-900">
        <span>Subtotal:</span>
        <span>{subtotal > 0 ? formatPrice(subtotal) : "Por confirmar"}</span>
      </p>
      <a
        href={`https://wa.me/${WHATSAPP}?text=${text}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 block w-full bg-navy-800 py-3 text-center text-sm font-medium text-white transition hover:bg-navy-900"
      >
        Pedir cotización por WhatsApp
      </a>
      <Link
        href="/productos"
        className="mt-4 block text-center text-sm text-navy-800 underline underline-offset-2"
      >
        Seguir viendo el catálogo
      </Link>
    </div>
  );
}
