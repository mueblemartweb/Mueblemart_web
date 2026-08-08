export type ProductCategory =
  | "Sala"
  | "Comedor"
  | "Recámara"
  | "Estudio"
  | "Exterior"
  | "Decoración";

export type ProductMaterial = "Madera" | "Tela" | "Piel" | "Metal";

export type ProductIcon =
  | "sofa"
  | "armchair"
  | "table"
  | "bed"
  | "lamp"
  | "chair"
  | "shelf"
  | "vase";

export interface ProductImage {
  icon: ProductIcon;
  swatch: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  material: ProductMaterial;
  colorName: string;
  colorSwatch: string;
  description: string;
  specs: Record<string, string>;
  images: ProductImage[];
  available: boolean;
  featured?: boolean;
}
