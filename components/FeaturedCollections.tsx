import Link from "next/link";
import { PlaceholderImage } from "./PlaceholderImage";

const collections = [
  { name: "Sala", icon: "sofa", swatch: "#6b4226" },
  { name: "Comedor", icon: "table", swatch: "#8a6a45" },
  { name: "Recámara", icon: "bed", swatch: "#c9b79c" },
] as const;

export function FeaturedCollections() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <h2 className="mb-8 text-center font-serif text-2xl text-navy-900 sm:text-3xl">
        Colecciones Destacadas
      </h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {collections.map((c) => (
          <div key={c.name} className="flex flex-col">
            <div className="relative aspect-4/3 overflow-hidden">
              <PlaceholderImage
                icon={c.icon}
                swatch={c.swatch}
                alt={c.name}
                className="h-full w-full"
              />
            </div>
            <div className="mt-4 flex flex-col items-center gap-3 text-center">
              <h3 className="font-serif text-xl text-navy-900">{c.name}</h3>
              <Link
                href={`/productos?categoria=${encodeURIComponent(c.name)}`}
                className="border border-navy-800 px-5 py-2 text-sm text-navy-800 hover:bg-navy-800 hover:text-white"
              >
                Ver más
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
