import { NextResponse } from "next/server";
import { getCart } from "@/lib/woocommerce/cart";

export async function GET() {
  try {
    const cart = await getCart();
    return NextResponse.json(cart);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Impossible de charger le panier";
    return NextResponse.json({ message }, { status: 500 });
  }
}
