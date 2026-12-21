import { NextResponse } from "next/server";
import {
  buildJazzCashCheckoutPayload,
  getJazzCashConfig,
  isJazzCashConfigured,
  type JazzCashChannel,
} from "@/lib/jazzcash";
import { createStoreOrder } from "@/lib/woocommerce";
import type { CreateOrderInput } from "@/types/store";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as CreateOrderInput & {
      channel?: JazzCashChannel;
    };

    if (!body?.items || body.items.length === 0) {
      return NextResponse.json(
        { success: false, message: "Your cart is empty." },
        { status: 400 }
      );
    }

    if (
      !body.customer?.lastName ||
      !body.customer?.phone ||
      !body.customer?.address ||
      !body.customer?.city
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please complete all required delivery fields.",
        },
        { status: 400 }
      );
    }

    const orderResult = await createStoreOrder({
      customer: body.customer,
      items: body.items,
      paymentMethod: "jazzcash",
      couponCode: body.couponCode,
    });

    const reqOrigin = new URL(req.url).origin;
    const cfg = getJazzCashConfig();
    const configured = isJazzCashConfigured();

    if (!configured) {
      return NextResponse.json({
        success: true,
        configured: false,
        orderNumber: orderResult.orderNumber,
        total: orderResult.total,
        returnUrl: `${reqOrigin}/api/jazzcash/callback`,
        message:
          "JazzCash Merchant credentials are not set in .env.local yet. Add JAZZCASH_MERCHANT_ID, JAZZCASH_PASSWORD, and JAZZCASH_INTEGRITY_SALT to enable live/sandbox redirection.",
      });
    }

    const itemSummary = body.items
      .map((i) => `${i.title} x${i.quantity}`)
      .join(", ");

    const payload = buildJazzCashCheckoutPayload({
      orderNumber: orderResult.orderNumber,
      amountPKR: orderResult.total,
      description: `Elaris Naturals Order #${orderResult.orderNumber}: ${itemSummary}`,
      customerPhone: body.customer.phone,
      customerEmail: body.customer.email,
      channel: body.channel || "hosted",
      wcOrderId: orderResult.wcOrderId,
      originUrl: cfg.siteUrl.includes("localhost") ? reqOrigin : cfg.siteUrl,
    });

    return NextResponse.json({
      success: true,
      configured: true,
      env: cfg.env,
      orderNumber: orderResult.orderNumber,
      total: orderResult.total,
      txnRefNo: payload.txnRefNo,
      gatewayUrl: payload.gatewayUrl,
      fields: payload.fields,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to initiate JazzCash payment.",
      },
      { status: 500 }
    );
  }
}
