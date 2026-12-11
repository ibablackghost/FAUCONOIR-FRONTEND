import { wooFetch } from "./client";
import type { GetProductsParams, WooProduct } from "./types";

export async function getProducts(
  params: GetProductsParams = {},
): Promise<WooProduct[]> {
  const search = new URLSearchParams();
  search.set("page", String(params.page ?? 1));
  search.set("per_page", String(params.perPage ?? 12));

  if (params.search) search.set("search", params.search);
  if (params.category) search.set("category", String(params.category));
  if (params.orderby) search.set("orderby", params.orderby);
  if (params.order) search.set("order", params.order);

  return wooFetch<WooProduct[]>(`/products?${search.toString()}`, {
    cache: "no-store",
  });
}

export async function getProductBySlug(slug: string): Promise<WooProduct | null> {
  const products = await wooFetch<WooProduct[]>(
    `/products?slug=${encodeURIComponent(slug)}`,
  );
  return products[0] ?? null;
}

export async function getProductById(id: number): Promise<WooProduct> {
  return wooFetch<WooProduct>(`/products/${id}`);
}

export async function getProductsByIds(ids: number[]): Promise<WooProduct[]> {
  if (ids.length === 0) return [];
  return Promise.all(ids.map((id) => getProductById(id)));
}
