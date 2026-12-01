import { wooFetch } from "./client";
import type { WooCategory } from "./types";

export async function getCategories(): Promise<WooCategory[]> {
  return wooFetch<WooCategory[]>("/products/categories?per_page=100");
}
