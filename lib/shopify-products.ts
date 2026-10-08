import { shopifyFetch, PRODUCTS_QUERY, PRODUCT_BY_HANDLE_QUERY } from "./shopify";
import { Product } from "./types";

export const KNOWN_CATEGORIES = [
  "Sala",
  "Comedor",
  "Recámara",
  "Estudio",
  "Exterior",
  "Decoración",
] as const;

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

function resolveCategory(tags: string[]): string {
  const match = KNOWN_CATEGORIES.find((cat) =>
    tags.some((tag) => normalize(tag) === normalize(cat))
  );
  return match ?? tags[0] ?? "Sin categoría";
}

interface ShopifyMoney {
  amount: string;
}

interface ShopifyProductNode {
  id: string;
  handle: string;
  title: string;
  description: string;
  tags: string[];
  productType: string;
  availableForSale: boolean;
  priceRange: { minVariantPrice: ShopifyMoney };
  compareAtPriceRange?: { minVariantPrice: ShopifyMoney };
  images: { nodes: { url: string; altText: string | null }[] };
  variants: {
    nodes: {
      id: string;
      title: string;
      availableForSale: boolean;
      price: ShopifyMoney;
      selectedOptions: { name: string; value: string }[];
    }[];
  };
}

function mapProduct(node: ShopifyProductNode): Product {
  const category = resolveCategory(node.tags);
  const defaultVariant = node.variants.nodes[0];
  const compareAt = Number(node.compareAtPriceRange?.minVariantPrice.amount ?? 0);

  return {
    id: node.id,
    slug: node.handle,
    title: node.title,
    category,
    type: node.productType,
    price: Number(node.priceRange.minVariantPrice.amount),
    compareAtPrice: compareAt > 0 ? compareAt : undefined,
    description: node.description,
    specs: {
      Categoría: category,
      ...(node.productType ? { Tipo: node.productType } : {}),
    },
    images: node.images.nodes.map((img) => ({
      url: img.url,
      alt: img.altText ?? node.title,
    })),
    available: node.availableForSale,
    variantId: defaultVariant?.id ?? "",
    variants: node.variants.nodes.map((v) => ({
      id: v.id,
      title: v.title,
      price: Number(v.price.amount),
      available: v.availableForSale,
    })),
  };
}

export async function getAllProducts(): Promise<Product[]> {
  const data = await shopifyFetch<{ products: { nodes: ShopifyProductNode[] } }>(
    PRODUCTS_QUERY,
    { first: 100 }
  );
  return data.products.nodes.map(mapProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const data = await shopifyFetch<{ product: ShopifyProductNode | null }>(
    PRODUCT_BY_HANDLE_QUERY,
    { handle: slug }
  );
  return data.product ? mapProduct(data.product) : null;
}

export function getRelatedProducts(product: Product, all: Product[], limit = 4) {
  return all
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}
