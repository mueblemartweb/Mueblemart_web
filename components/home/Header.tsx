"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { CartIconSvg } from "@/components/icons";

const links = [
  { label: "Nosotros", href: "#nosotros" },
  { label: "Filosofía", href: "#filosofia" },
  { label: "Por qué elegirnos", href: "#porque" },
  { label: "Galería", href: "#galeria" },
  { label: "Reseñas", href: "#resenas" },
  { label: "Ubicación", href: "#ubicacion" },
];

export function HomeHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { totalCount, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out ${
        solid
          ? "border-b border-border/70 bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="#top"
          aria-label="MuebleMart inicio"
          className={`transition-opacity duration-500 ease-out ${
            solid ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <img
            src="/home/wordmark.png"
            alt="Mueblería Mueble Mart"
            width={771}
            height={188}
            className="h-9 w-auto object-contain lg:h-10"
          />
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`relative text-[13px] tracking-wide transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-walnut after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100 ${
                solid
                  ? "text-foreground/75 hover:text-navy"
                  : "text-primary-foreground/85 hover:text-primary-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={openCart}
            aria-label="Carrito"
            className={`relative transition-colors duration-300 ${
              solid ? "text-navy" : "text-primary-foreground"
            }`}
          >
            <CartIconSvg className="h-5 w-5" />
            {totalCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-copper-600 px-1 text-[10px] text-white">
                {totalCount}
              </span>
            )}
          </button>

          <Link
            href="/productos"
            className={`hidden rounded-full px-6 py-2.5 text-[13px] transition-all duration-500 lg:inline-flex ${
              solid
                ? "bg-navy text-primary-foreground hover:bg-navy-soft"
                : "border border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10"
            }`}
          >
            Ver catálogo
          </Link>

          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden ${solid ? "text-navy" : "text-primary-foreground"}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-sm text-foreground/80"
                >
                  {l.label}
                </a>
              ))}
              <Link
                href="/productos"
                onClick={() => setOpen(false)}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm text-primary-foreground"
              >
                Ver catálogo
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
