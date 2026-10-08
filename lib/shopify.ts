import { createStorefrontApiClient } from "@shopify/storefront-api-client";

const client = createStorefrontApiClient({
  storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!,
  apiVersion: "2026-10",
  publicAccessToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN!,
});

export async function shopifyFetch<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> {
  const { data, errors } = await client.request(query, { variables });
  if (errors) {
    throw new Error(
      typeof errors === "object" && "message" in errors
        ? String(errors.message)
        : "Error en la consulta a Shopify"
    );
  }
  return data as T;
}

const PRODUCT_FIELDS = `
  id
  handle
  title
  description
  tags
  productType
  availableForSale
  priceRange {
    minVariantPrice { amount }
  }
  compareAtPriceRange {
    minVariantPrice { amount }
  }
  images(first: 6) {
    nodes { url altText }
  }
  variants(first: 10) {
    nodes {
      id
      title
      availableForSale
      price { amount }
      selectedOptions { name value }
    }
  }
`;

export const PRODUCTS_QUERY = `
  query Products($first: Int!) {
    products(first: $first) {
      nodes { ${PRODUCT_FIELDS} }
    }
  }
`;

export const PRODUCT_BY_HANDLE_QUERY = `
  query ProductByHandle($handle: String!) {
    product(handle: $handle) { ${PRODUCT_FIELDS} }
  }
`;

export const CART_CREATE_MUTATION = `
  mutation CartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart { id checkoutUrl }
      userErrors { field message }
    }
  }
`;
