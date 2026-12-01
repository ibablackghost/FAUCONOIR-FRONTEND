import { NextResponse } from "next/server";
import { addToCart } from "@/lib/woocommerce/cart";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      productId?: number;
      quantity?: number;
    };

    if (!body.productId) {
      return NextResponse.json(
        { message: "productId requis" },
        { status: 400 },
      );
    }

    const cart = await addToCart(body.productId, body.quantity ?? 1);
    return NextResponse.json(cart);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Ajout au panier impossible";
    return NextResponse.json({ message }, { status: 500 });
  }
}
