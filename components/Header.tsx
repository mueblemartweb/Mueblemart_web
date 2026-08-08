"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { CartIconSvg } from "./icons";

export function Header() {
  const { totalCount, openCart } = useCart();

  return (
    <header className="border-b border-navy-100 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="MuebleMart inicio">
          <img
            src="/home/wordmark.png"
            alt="Mueblería Mueble Mart"
            width={771}
            height={188}
            className="h-9 w-auto object-contain lg:h-10"
          />
        </Link>

        <button
          type="button"
          onClick={openCart}
          aria-label="Carrito"
          className="relative text-navy-800"
        >
          <CartIconSvg className="h-5 w-5" />
          {totalCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-copper-600 px-1 text-[10px] text-white">
              {totalCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
