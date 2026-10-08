import { shopifyFetch, CART_CREATE_MUTATION } from "./shopify";
import { CartItem } from "./cart-context";

interface CartCreateResponse {
  cartCreate: {
    cart: { id: string; checkoutUrl: string } | null;
    userErrors: { field: string[]; message: string }[];
  };
}

export async function createCheckoutUrl(items: CartItem[]): Promise<string> {
  const lines = items.map((item) => ({
    merchandiseId: item.variantId,
    quantity: item.qty,
  }));

  const data = await shopifyFetch<CartCreateResponse>(CART_CREATE_MUTATION, { lines });

  if (data.cartCreate.userErrors.length > 0) {
    throw new Error(data.cartCreate.userErrors.map((e) => e.message).join(", "));
  }
  if (!data.cartCreate.cart) {
    throw new Error("No se pudo crear el carrito en Shopify");
  }
  return data.cartCreate.cart.checkoutUrl;
}
