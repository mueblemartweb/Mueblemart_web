import { Suspense } from "react";
import { ProductsCatalog } from "@/components/ProductsCatalog";

export const metadata = {
  title: "Catálogo | Mueblería Mueble-Mart",
};

export default function ProductosPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">Cargando…</div>}>
      <ProductsCatalog />
    </Suspense>
  );
}
