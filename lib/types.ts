export interface ProductImage {
  url: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: string;
  type: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  specs: Record<string, string>;
  images: ProductImage[];
  available: boolean;
  variantId: string;
  variants: ProductVariant[];
}
