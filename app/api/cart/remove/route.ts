import { NextResponse } from "next/server";
import { removeCartItem } from "@/lib/woocommerce/cart";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { key?: string };

    if (!body.key) {
      return NextResponse.json({ message: "key requis" }, { status: 400 });
    }

    const cart = await removeCartItem(body.key);
    return NextResponse.json(cart);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Suppression impossible";
    return NextResponse.json({ message }, { status: 500 });
  }
}
