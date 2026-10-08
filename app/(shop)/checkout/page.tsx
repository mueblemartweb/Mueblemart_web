"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { createCheckoutUrl } from "@/lib/shopify-cart";

export default function CheckoutPage() {
  const { items } = useCart();
  const [error, setError] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;

    let cancelled = false;
    createCheckoutUrl(items)
      .then((url) => {
        if (!cancelled) window.location.href = url;
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-2xl text-navy-900">Tu carrito está vacío</h1>
        <p className="mt-4 text-sm leading-relaxed text-navy-800/70">
          Agrega productos a tu carrito antes de proceder al pago.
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

  if (error) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-2xl text-navy-900">No pudimos iniciar el pago</h1>
        <p className="mt-4 text-sm leading-relaxed text-navy-800/70">
          Ocurrió un problema al conectar con el pago seguro. Intenta de nuevo en unos momentos.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block bg-navy-800 px-6 py-3 text-sm font-medium text-white hover:bg-navy-900"
        >
          Seguir Comprando
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <h1 className="font-serif text-2xl text-navy-900">Redirigiendo a pago seguro…</h1>
      <p className="mt-4 text-sm leading-relaxed text-navy-800/70">
        Estamos preparando tu pedido, en un momento te llevamos al pago.
      </p>
    </div>
  );
}
