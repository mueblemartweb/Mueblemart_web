import catalog from "./catalog.json";
import { Product } from "./types";

// Catálogo local: datos en lib/catalog.json e imágenes en public/productos/.
// Sin dependencia de Shopify. Precio 0 = precio por confirmar (no inventar).
export const CATEGORY_LABELS: Record<string, string> = {
  recamaras: "Recámaras",
  tocadores: "Tocadores",
  comedores: "Comedores",
  "porta-pantallas-y-libreros": "Porta-pantallas y Libreros",
  infantil: "Infantil",
  "mesas-y-salas": "Mesas y Salas",
};

export function categoryLabel(slug: string): string {
  return CATEGORY_LABELS[slug] ?? slug;
}

interface CatalogEntry {
  slug: string;
  title: string;
  category: string;
  description: string;
  medidas: string;
  price: number;
  image: string;
}

function mapProduct(entry: CatalogEntry): Product {
  return {
    id: entry.slug,
    slug: entry.slug,
    title: entry.title,
    category: entry.category,
    type: categoryLabel(entry.category),
    price: entry.price,
    description: entry.description,
    specs: {
      Categoría: categoryLabel(entry.category),
      ...(entry.medidas ? { Medidas: entry.medidas } : {}),
    },
    images: [{ url: entry.image, alt: entry.title }],
    available: true,
    variantId: entry.slug,
    variants: [
      { id: entry.slug, title: "Default Title", price: entry.price, available: true },
    ],
  };
}

const PRODUCTS: Product[] = (catalog as CatalogEntry[]).map(mapProduct);

export async function getAllProducts(): Promise<Product[]> {
  return PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export function getRelatedProducts(product: Product, all: Product[], limit = 4) {
  return all
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
