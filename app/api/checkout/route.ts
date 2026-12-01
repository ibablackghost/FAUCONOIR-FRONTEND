import { NextResponse } from "next/server";
import { checkout, type CheckoutPayload } from "@/lib/woocommerce/cart";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutPayload;

    if (
      !body.billing_address?.email ||
      !body.billing_address?.first_name ||
      !body.billing_address?.last_name
    ) {
      return NextResponse.json(
        { message: "Coordonnées de facturation incomplètes" },
        { status: 400 },
      );
    }

    const result = await checkout({
      ...body,
      shipping_address: body.shipping_address ?? body.billing_address,
    });

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Checkout impossible";
    return NextResponse.json({ message }, { status: 500 });
  }
}
