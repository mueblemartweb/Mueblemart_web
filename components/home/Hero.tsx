"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, MapPin } from "lucide-react";

const EASE = [0.22, 0.61, 0.36, 1] as const;

export function HomeHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <motion.img
        src="/home/hero.jpg"
        alt="Sala moderna y elegante amueblada por MuebleMart"
        width={1920}
        height={1280}
        style={{ y, scale }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-navy/35" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-navy/70 to-transparent" />

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 mx-auto max-w-4xl px-6 text-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
          className="text-[11px] uppercase tracking-[0.42em] text-primary-foreground/70"
        >
          Mueblería Mueble Mart · Cedral, S.L.P.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 26, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
          className="mt-8 text-balance text-4xl leading-[1.08] text-primary-foreground sm:text-6xl lg:text-7xl"
        >
          Muebles que transforman cada espacio en un hogar.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.5 }}
          className="mx-auto mt-8 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/80 sm:text-lg"
        >
          Más que una mueblería, somos especialistas en ayudarte a crear
          espacios cómodos, elegantes y funcionales para toda tu familia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/productos"
            className="group inline-flex items-center gap-2 rounded-full bg-primary-foreground px-8 py-3.5 text-sm text-navy shadow-soft transition-all duration-500 hover:-translate-y-0.5 hover:shadow-lift"
          >
            Ver catálogo
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
          <a
            href="#ubicacion"
            className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/45 px-8 py-3.5 text-sm text-primary-foreground transition-all duration-500 hover:-translate-y-0.5 hover:bg-primary-foreground/10"
          >
            <MapPin className="h-4 w-4" />
            Ver ubicación
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
