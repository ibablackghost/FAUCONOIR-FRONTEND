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

    const billing = body.billing_address;
    const shipping =
      body.shipping_address ??
      (() => {
        const { email: _email, ...rest } = billing;
        return rest;
      })();

    const result = await checkout({
      ...body,
      billing_address: billing,
      shipping_address: shipping,
    });

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Checkout impossible";
    return NextResponse.json({ message }, { status: 500 });
  }
}
