"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Armchair,
  ShieldCheck,
  Hammer,
  Sparkles,
  LayoutGrid,
  HeartHandshake,
  Truck,
  BadgeCheck,
  Star,
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Mail,
  ArrowUpRight,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { ProductsCatalog } from "@/components/ProductsCatalog";

function Eyebrow({
  children,
  className = "text-walnut",
}: {
  children: string;
  className?: string;
}) {
  return (
    <p className={`text-[11px] uppercase tracking-[0.4em] ${className}`}>
      {children}
    </p>
  );
}

/* ---------------- Catálogo ---------------- */

export function Catalog() {
  return (
    <section id="catalogo" className="bg-mist py-28 lg:py-36">
      <Reveal className="mx-auto max-w-2xl px-6 text-center lg:px-10">
        <Eyebrow>Catálogo</Eyebrow>
        <h2 className="mt-6 text-3xl text-navy sm:text-4xl">
          Encuentra tu mueble ideal.
        </h2>
      </Reveal>

      <div className="mt-16">
        <Suspense
          fallback={
            <p className="px-6 text-center text-sm text-muted-foreground">
              Cargando…
            </p>
          }
        >
          <ProductsCatalog />
        </Suspense>
      </div>
    </section>
  );
}

/* ---------------- Colecciones Destacadas ---------------- */

const collections = [
  { name: "Recámaras", slug: "recamaras", src: "/home/g2.jpg", alt: "Recámara serena con cabecera de madera" },
  { name: "Tocadores", slug: "tocadores", src: "/home/g3.jpg", alt: "Tocadores de madera" },
  { name: "Comedores", slug: "comedores", src: "/home/g1.jpg", alt: "Comedor elegante con mesa redonda de madera" },
  { name: "Porta-pantallas y Libreros", slug: "porta-pantallas-y-libreros", src: "/home/g4.jpg", alt: "Librero y mueble porta-pantallas de madera" },
  { name: "Infantil", slug: "infantil", src: "/home/g6.jpg", alt: "Muebles infantiles de madera" },
  { name: "Mesas y Salas", slug: "mesas-y-salas", src: "/home/g5.jpg", alt: "Sala luminosa con sofá neutro" },
] as const;

export function Collections() {
  return (
    <section id="colecciones" className="bg-background py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Catálogo</Eyebrow>
          <h2 className="mt-6 text-3xl text-navy sm:text-4xl">
            Colecciones Destacadas
          </h2>
        </Reveal>

        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <StaggerItem key={c.name}>
              <Link
                href={`/productos?categoria=${c.slug}`}
                className="group relative block aspect-4/3 overflow-hidden rounded-2xl shadow-soft"
              >
                <img
                  src={c.src}
                  alt={c.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-primary-foreground">
                    {c.name}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] text-primary-foreground/90">
                    Ver Colección
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------- Nosotros ---------------- */

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "6%"]);

  return (
    <section id="nosotros" className="bg-background py-28 lg:py-40">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-10">
        <Reveal>
          <Eyebrow>Quiénes somos</Eyebrow>
          <h2 className="mt-6 text-3xl leading-tight text-navy sm:text-4xl lg:text-5xl">
            Una tradición familiar dedicada al buen vivir.
          </h2>
          <div className="mt-8 space-y-6 text-[15px] leading-[1.85] text-muted-foreground">
            <p>
              MuebleMart nació de un oficio sencillo y honesto: acompañar a las
              familias mexicanas en el momento de hacer suya una casa. Con más
              de dos décadas de trayectoria, hemos crecido gracias a la
              confianza de quienes regresan por su segundo, tercer y cuarto
              mueble.
            </p>
            <p>
              Seleccionamos cada pieza con criterio: maderas nobles, textiles
              resistentes y acabados que envejecen con dignidad. Trabajamos con
              talleres que cuidan el detalle y con proveedores que comparten
              nuestro compromiso con la calidad.
            </p>
            <p>
              En nuestra sucursal encontrarás atención personalizada, asesoría
              real y el tiempo necesario para decidir sin prisas. Porque
              amueblar un hogar no es una compra: es una decisión que se vive
              todos los días.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-8">
            {[
              ["20+", "Años de experiencia"],
              ["8 mil", "Familias atendidas"],
              ["100%", "Asesoría personalizada"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl text-navy">{n}</p>
                <p className="mt-2 text-xs leading-snug text-muted-foreground">
                  {l}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.97, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.22, 0.61, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl shadow-lift"
        >
          <motion.img
            src="/home/about.jpg"
            alt="Interior elegante con mobiliario de madera de nogal"
            loading="lazy"
            width={1024}
            height={1280}
            style={{ y }}
            className="h-[560px] w-full scale-110 object-cover lg:h-[680px]"
          />
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Filosofía ---------------- */

const philosophy = [
  {
    icon: Sparkles,
    title: "Diseño",
    text: "Piezas de líneas limpias y proporciones equilibradas que conversan con cualquier espacio.",
  },
  {
    icon: Hammer,
    title: "Calidad",
    text: "Maderas nobles, estructuras firmes y acabados hechos para resistir la vida diaria.",
  },
  {
    icon: ShieldCheck,
    title: "Durabilidad",
    text: "Mobiliario pensado para acompañarte por años, no por temporadas.",
  },
];

export function Philosophy() {
  return (
    <section id="filosofia" className="sticky top-0 z-0 bg-mist py-14 md:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Nuestra filosofía</Eyebrow>
          <h2 className="mt-4 text-2xl text-navy sm:text-4xl md:mt-6">
            Tres principios que sostienen cada pieza.
          </h2>
        </Reveal>

        <Stagger className="mt-8 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory md:mt-20 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {philosophy.map(({ icon: Icon, title, text }) => (
            <StaggerItem
              key={title}
              className="w-[82%] shrink-0 snap-center sm:w-[60%] md:w-auto md:shrink"
            >
              <div className="group h-full rounded-3xl border border-border/70 bg-background p-6 shadow-soft transition-all duration-700 hover:-translate-y-1.5 hover:shadow-lift md:p-10">
                <Icon
                  className="h-6 w-6 text-walnut transition-transform duration-700 group-hover:scale-110 md:h-7 md:w-7"
                  strokeWidth={1.3}
                />
                <h3 className="mt-5 text-xl text-navy md:mt-8 md:text-2xl">{title}</h3>
                <div className="hairline my-4 md:my-6" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------- Por qué elegirnos ---------------- */

const reasons = [
  {
    icon: BadgeCheck,
    title: "Calidad garantizada",
    text: "Cada mueble pasa por una revisión detallada antes de llegar a tu hogar.",
  },
  {
    icon: LayoutGrid,
    title: "Amplia variedad",
    text: "Salas, comedores, recámaras y piezas decorativas para todos los estilos.",
  },
  {
    icon: HeartHandshake,
    title: "Atención personalizada",
    text: "Te acompañamos con asesoría honesta, sin prisas y sin presión de venta.",
  },
  {
    icon: Armchair,
    title: "Precios competitivos",
    text: "Trato directo con fabricantes para ofrecerte un valor justo y transparente.",
  },
  {
    icon: Truck,
    title: "Entrega confiable",
    text: "Coordinamos la entrega e instalación con puntualidad y cuidado.",
  },
  {
    icon: ShieldCheck,
    title: "Compromiso contigo",
    text: "Nuestra relación no termina en la entrega: seguimos a tu disposición.",
  },
];

function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden transition-all duration-500 ease-out hover:-translate-y-1.5 hover:scale-[1.02] hover:border-white/25 hover:shadow-[0_20px_60px_rgba(168,85,247,0.25)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.14), transparent 70%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

export function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  const distance = mobile ? 44 : 80;
  const rawY = useTransform(scrollYProgress, [0, 1], [distance, 0]);
  const y = useSpring(rawY, { stiffness: 120, damping: 26, mass: 0.4 });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.5, 1]);

  return (
    <motion.section
      ref={ref}
      id="porque"
      style={prefersReducedMotion ? { opacity } : { y }}
      className="will-change-transform relative z-10 overflow-hidden rounded-t-[28px] bg-[#170a26] py-28 lg:rounded-t-[44px] lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 65% at 50% -10%, rgba(168,85,247,0.55), transparent 60%), radial-gradient(80% 50% at 85% 100%, rgba(126,34,206,0.35), transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow className="text-primary-foreground/60">Por qué elegirnos</Eyebrow>
          <h2 className="mt-6 text-3xl text-primary-foreground sm:text-4xl">
            Razones para visitar MuebleMart.
          </h2>
        </Reveal>

        <Stagger className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <StaggerItem key={title}>
              <SpotlightCard className="h-full rounded-2xl border border-white/10 bg-white/[0.05] p-10 backdrop-blur-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15">
                  <Icon className="h-4 w-4 text-primary-foreground/80" strokeWidth={1.5} />
                </div>
                <h3 className="mt-7 font-display text-xl text-primary-foreground">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">
                  {text}
                </p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </motion.section>
  );
}

/* ---------------- Galería ---------------- */

const gallery = [
  { src: "/home/g1.jpg", alt: "Comedor elegante con mesa redonda de madera", span: "lg:col-span-5 lg:row-span-2 h-[420px] lg:h-full" },
  { src: "/home/g2.jpg", alt: "Recámara serena con cabecera de madera", span: "lg:col-span-7 h-[300px]" },
  { src: "/home/g5.jpg", alt: "Sala luminosa con sofá neutro", span: "lg:col-span-4 h-[300px]" },
  { src: "/home/g3.jpg", alt: "Sillón azul marino con mesa auxiliar de nogal", span: "lg:col-span-3 h-[300px]" },
  { src: "/home/g4.jpg", alt: "Estudio en casa con escritorio de madera", span: "lg:col-span-6 h-[340px]" },
  { src: "/home/g6.jpg", alt: "Terraza con mobiliario de exterior al atardecer", span: "lg:col-span-6 h-[340px]" },
];

export function Gallery() {
  return (
    <section id="galeria" className="bg-mist py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <Eyebrow>Galería</Eyebrow>
          <h2 className="mt-6 text-3xl text-navy sm:text-4xl">
            Ambientes que inspiran.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">
            Una selección editorial de espacios completos: salas, recámaras,
            comedores y detalles decorativos.
          </p>
        </Reveal>

        <Stagger
          gap={0.09}
          className="mt-16 grid auto-rows-min grid-cols-1 gap-4 lg:grid-cols-12"
        >
          {gallery.map((g) => (
            <StaggerItem key={g.alt} className={g.span}>
              <figure className="group h-full overflow-hidden rounded-2xl bg-background shadow-soft">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                />
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/* ---------------- Reseñas ---------------- */

const reviews = [
  {
    name: "Mariana G.",
    text: "Compramos la sala y el comedor. La asesoría fue impecable y la calidad superó lo que esperábamos. Volveremos por la recámara.",
  },
  {
    name: "Roberto L.",
    text: "Me sorprendió el trato: nadie te presiona, te explican materiales y te dan tiempo. Muy recomendable la visita a la sucursal.",
  },
  {
    name: "Sofía H.",
    text: "La entrega llegó puntual y armaron todo con mucho cuidado. Se nota el compromiso con el cliente en cada detalle.",
  },
  {
    name: "Andrés M.",
    text: "Muebles sólidos, bien hechos y con un diseño que no pasa de moda. Tres años después siguen impecables.",
  },
  {
    name: "Lucía R.",
    text: "Nos ayudaron a elegir tonos y medidas para un departamento pequeño. El resultado quedó precioso y muy funcional.",
  },
  {
    name: "Javier T.",
    text: "Excelente relación entre calidad y precio. Es de esas mueblerías donde uno siente confianza desde que entra.",
  },
];

export function Reviews() {
  const loop = [...reviews, ...reviews];
  return (
    <section id="resenas" className="overflow-hidden bg-background py-28 lg:py-36">
      <Reveal className="mx-auto max-w-2xl px-6 text-center">
        <Eyebrow>Reseñas</Eyebrow>
        <h2 className="mt-6 text-3xl text-navy sm:text-4xl">
          Lo que nuestros clientes opinan
        </h2>
      </Reveal>

      <Reveal delay={0.15} className="relative mt-16">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="group flex w-max gap-6 px-6">
          <div className="marquee-track flex w-max gap-6 group-hover:[animation-play-state:paused]">
            {loop.map((r, i) => (
              <article
                key={`${r.name}-${i}`}
                className="w-[340px] shrink-0 rounded-3xl border border-border/70 bg-background p-9 shadow-soft transition-all duration-700 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex gap-1 text-walnut">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-6 text-sm leading-[1.85] text-muted-foreground">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="hairline my-6" />
                <p className="font-display text-base text-navy">{r.name}</p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- CTA ---------------- */

const MAPS_URL = "https://maps.app.goo.gl/KFReEyA1Pi9ZvBBv7";

export function CTA() {
  return (
    <section className="bg-navy py-28 lg:py-36">
      <Reveal className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-balance text-3xl leading-tight text-primary-foreground sm:text-5xl">
          Encuentra el mueble ideal para tu hogar.
        </h2>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/productos"
            className="group inline-flex items-center gap-2 rounded-full bg-primary-foreground px-9 py-4 text-sm text-navy transition-all duration-500 hover:-translate-y-0.5 hover:shadow-lift"
          >
            Ver catálogo
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-primary-foreground/45 px-9 py-4 text-sm text-primary-foreground transition-all duration-500 hover:-translate-y-0.5 hover:bg-primary-foreground/10"
          >
            Cómo llegar
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Ubicación ---------------- */

const contact = [
  {
    icon: MapPin,
    label: "Dirección",
    value: "Blvd. Manuel José Othón 526, Centro, 78520 Cedral, S.L.P.",
  },
  { icon: Phone, label: "Teléfono", value: "(488) 100 0000" },
  { icon: MessageCircle, label: "WhatsApp", value: "+52 488 100 0000" },
  { icon: Clock, label: "Horario", value: "Lun a Sáb 9:00 – 20:00 · Dom 10:00 – 15:00" },
  { icon: Mail, label: "Correo", value: "contacto@mueblemart.mx" },
];

export function Location() {
  return (
    <section id="ubicacion" className="bg-mist py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="max-w-2xl">
          <Eyebrow>Ubicación</Eyebrow>
          <h2 className="mt-6 text-3xl text-navy sm:text-4xl">
            Te esperamos en nuestra sucursal.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="overflow-hidden rounded-3xl shadow-soft">
              <iframe
                title="Mapa de ubicación de MuebleMart"
                src="https://www.google.com/maps?q=Muebleria+Mueble+Mart,+Blvd.+Manuel+Jose+Othon+526,+Centro,+78520+Cedral,+S.L.P.&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[420px] w-full border-0 lg:h-[520px]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col justify-center">
            <dl className="space-y-8">
              {contact.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-5">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-walnut" strokeWidth={1.4} />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="mt-2 text-[15px] text-navy">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <div className="mt-12 flex flex-col gap-4 sm:flex-row">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 text-sm text-primary-foreground transition-all duration-500 hover:-translate-y-0.5 hover:bg-navy-soft hover:shadow-lift sm:w-auto"
              >
                Ver en Google Maps
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <Link
                href="/productos"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-navy/30 px-8 py-4 text-sm text-navy transition-all duration-500 hover:-translate-y-0.5 hover:bg-navy/5 sm:w-auto"
              >
                Ver catálogo
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
