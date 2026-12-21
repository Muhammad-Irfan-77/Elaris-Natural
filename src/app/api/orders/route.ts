import { NextResponse } from "next/server";
import { createStoreOrder } from "@/lib/woocommerce";
import type { CreateOrderInput } from "@/types/store";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CreateOrderInput;
    if (!body?.items || body.items.length === 0) {
      return NextResponse.json(
        { success: false, message: "Your cart is empty." },
        { status: 400 }
      );
    }
    if (!body.customer?.lastName || !body.customer?.phone || !body.customer?.address || !body.customer?.city) {
      return NextResponse.json(
        { success: false, message: "Please complete all required delivery fields." },
        { status: 400 }
      );
    }

    const result = await createStoreOrder(body);
    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create order.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
