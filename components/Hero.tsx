import Link from "next/link";
import { PlaceholderImage } from "./PlaceholderImage";

export function Hero() {
  return (
    <div className="relative flex h-full min-h-96 items-center overflow-hidden bg-cream-200">
      <PlaceholderImage
        icon="sofa"
        swatch="#c9b79c"
        alt="Sala de estar MuebleMart"
        className="absolute inset-0 h-full w-full"
      />
      <div className="absolute inset-0 bg-navy-950/25" />
      <div className="relative px-8 sm:px-12">
        <h1 className="max-w-md font-serif text-3xl leading-tight text-white sm:text-4xl">
          Transformamos espacios en hogares
        </h1>
        <Link
          href="/productos"
          className="mt-6 inline-block bg-navy-900 px-6 py-3 text-sm font-medium text-white hover:bg-navy-800"
        >
          Ver Colección
        </Link>
      </div>
    </div>
  );
}
