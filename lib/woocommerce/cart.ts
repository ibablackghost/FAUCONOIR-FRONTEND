import { cookies } from "next/headers";
import type {
  CheckoutBillingAddress,
  CheckoutShippingAddress,
} from "./checkout-address";
import { wooCartFetch } from "./client";
import type { WooCart } from "./types";

export type {
  CheckoutBillingAddress,
  CheckoutShippingAddress,
} from "./checkout-address";

export const CART_TOKEN_COOKIE = "woo_cart_token";
export const CART_NONCE_COOKIE = "woo_cart_nonce";

export async function readCartSession() {
  const jar = await cookies();
  return {
    cartToken: jar.get(CART_TOKEN_COOKIE)?.value ?? null,
    nonce: jar.get(CART_NONCE_COOKIE)?.value ?? null,
  };
}

export async function persistCartSession(
  cartToken: string | null,
  nonce: string | null,
) {
  const jar = await cookies();
  const common = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };

  if (cartToken) {
    jar.set(CART_TOKEN_COOKIE, cartToken, common);
  }
  if (nonce) {
    jar.set(CART_NONCE_COOKIE, nonce, common);
  }
}

async function withSession<T>(
  run: (session: {
    cartToken: string | null;
    nonce: string | null;
  }) => Promise<{ data: T; cartToken: string | null; nonce: string | null }>,
) {
  const session = await readCartSession();
  const result = await run(session);
  await persistCartSession(result.cartToken, result.nonce);
  return result.data;
}

export async function getCart(): Promise<WooCart> {
  return withSession((session) =>
    wooCartFetch<WooCart>("/cart", {
      method: "GET",
      cartToken: session.cartToken,
      nonce: session.nonce,
    }),
  );
}

export async function addToCart(productId: number, quantity = 1): Promise<WooCart> {
  return withSession((session) =>
    wooCartFetch<WooCart>("/cart/add-item", {
      method: "POST",
      cartToken: session.cartToken,
      nonce: session.nonce,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: productId, quantity }),
    }),
  );
}

export async function updateCartItem(
  key: string,
  quantity: number,
): Promise<WooCart> {
  return withSession((session) =>
    wooCartFetch<WooCart>("/cart/update-item", {
      method: "POST",
      cartToken: session.cartToken,
      nonce: session.nonce,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key, quantity }),
    }),
  );
}

export async function removeCartItem(key: string): Promise<WooCart> {
  return withSession((session) =>
    wooCartFetch<WooCart>("/cart/remove-item", {
      method: "POST",
      cartToken: session.cartToken,
      nonce: session.nonce,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    }),
  );
}

export type CheckoutPaymentData = { key: string; value: string };

export type CheckoutPayload = {
  billing_address: CheckoutBillingAddress;
  shipping_address?: CheckoutShippingAddress;
  payment_method?: string;
  payment_data?: CheckoutPaymentData[];
  customer_note?: string;
};

export type CheckoutResult = {
  order_id: number;
  order_key?: string;
  status?: string;
  customer_note?: string;
  payment_result?: {
    payment_status?: string;
    payment_details?: { key: string; value: string }[];
    redirect_url?: string;
  };
};

export async function checkout(
  payload: CheckoutPayload,
): Promise<CheckoutResult> {
  return withSession((session) =>
    wooCartFetch<CheckoutResult>("/checkout", {
      method: "POST",
      cartToken: session.cartToken,
      nonce: session.nonce,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  );
}
