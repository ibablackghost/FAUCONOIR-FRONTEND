import { NextResponse } from "next/server";
import { updateCartItem } from "@/lib/woocommerce/cart";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      key?: string;
      quantity?: number;
    };

    if (!body.key || typeof body.quantity !== "number") {
      return NextResponse.json(
        { message: "key et quantity requis" },
        { status: 400 },
      );
    }

    const cart = await updateCartItem(body.key, body.quantity);
    return NextResponse.json(cart);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Mise à jour panier impossible";
    return NextResponse.json({ message }, { status: 500 });
  }
}
