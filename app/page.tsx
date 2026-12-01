import { BrandStatement } from "@/components/home/BrandStatement";
import { CategoryCampaign } from "@/components/home/CategoryCampaign";
import { HeritageStory } from "@/components/home/HeritageStory";
import { Hero } from "@/components/home/Hero";
import { ProductRail } from "@/components/home/ProductRail";
import { SiteShell } from "@/components/layout/SiteShell";
import { getProducts } from "@/lib/woocommerce/products";
import type { WooProduct } from "@/lib/woocommerce/types";

export default async function HomePage() {
  let products: WooProduct[] = [];
  let error: string | null = null;

  try {
    products = await getProducts({ perPage: 8 });
  } catch {
    error = "unavailable";
  }

  return (
    <SiteShell>
      <Hero href="/boutique" />
      <HeritageStory />
      <CategoryCampaign />
      <ProductRail products={products} error={error} />
      <BrandStatement />
    </SiteShell>
  );
}
