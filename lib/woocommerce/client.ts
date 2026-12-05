const DEFAULT_REVALIDATE = 60;

export function getWooBaseUrl(): string {
  const url = process.env.WOOCOMMERCE_URL?.replace(/\/$/, "");
  if (!url) {
    throw new Error("WOOCOMMERCE_URL is not configured");
  }
  return url;
}

export async function wooFetch<T>(
  path: string,
  init?: RequestInit & { revalidate?: number },
): Promise<T> {
  const { revalidate = DEFAULT_REVALIDATE, cache, ...requestInit } = init ?? {};
  const url = `${getWooBaseUrl()}/wp-json/wc/store/v1${path}`;

  const response = await fetch(url, {
    ...requestInit,
    cache,
    headers: {
      Accept: "application/json",
      ...(requestInit.headers ?? {}),
    },
    ...(cache === "no-store" ? {} : { next: { revalidate } }),
  });

  if (!response.ok) {
    throw new Error(`WooCommerce Store API error ${response.status} for ${path}`);
  }

  return response.json() as Promise<T>;
}

export type WooCartResponse<T> = {
  data: T;
  cartToken: string | null;
  nonce: string | null;
};

export async function wooCartFetch<T>(
  path: string,
  init?: RequestInit & {
    cartToken?: string | null;
    nonce?: string | null;
  },
): Promise<WooCartResponse<T>> {
  const { cartToken, nonce, ...requestInit } = init ?? {};
  const url = `${getWooBaseUrl()}/wp-json/wc/store/v1${path}`;

  const headers = new Headers(requestInit.headers);
  headers.set("Accept", "application/json");
  if (cartToken) headers.set("Cart-Token", cartToken);
  if (nonce) headers.set("Nonce", nonce);

  const response = await fetch(url, {
    ...requestInit,
    headers,
    cache: "no-store",
  });

  const nextToken = response.headers.get("Cart-Token") ?? cartToken ?? null;
  const nextNonce = response.headers.get("Nonce") ?? nonce ?? null;

  if (!response.ok) {
    let message = `WooCommerce cart error ${response.status}`;
    try {
      const errorBody = (await response.json()) as {
        message?: string;
        code?: string;
        data?: {
          params?: Record<string, string>;
          details?: Record<string, { message?: string }>;
        };
      };
      message = errorBody.message || message;
      const details = errorBody.data?.details;
      if (details) {
        const parts = Object.values(details)
          .map((d) => d?.message)
          .filter(Boolean);
        if (parts.length) message = `${message} — ${parts.join(" · ")}`;
      }
    } catch {
      // ignore parse errors
    }
    throw new Error(message);
  }

  const data = (await response.json()) as T;
  return { data, cartToken: nextToken, nonce: nextNonce };
}
