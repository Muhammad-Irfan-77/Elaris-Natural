import { NextResponse } from "next/server";
import {
  isOwnerAuthenticated,
  readStockOverrides,
  writeStockOverrides,
} from "@/lib/stock";
import { getProducts, updateWooCommerceStockStatus } from "@/lib/woocommerce";

export async function GET() {
  const authed = await isOwnerAuthenticated();
  if (!authed) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const products = await getProducts();
  return NextResponse.json({ products });
}

export async function PUT(req: Request) {
  const authed = await isOwnerAuthenticated();
  if (!authed) {
    return NextResponse.json(
      { success: false, message: "Owner login required." },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as {
      productId?: string;
      wcProductId?: number;
      variantId?: string;
      wcVariationId?: number;
      inStock?: boolean;
    };

    if (typeof body.inStock !== "boolean" || (!body.productId && !body.variantId)) {
      return NextResponse.json(
        { success: false, message: "Invalid stock update payload." },
        { status: 400 }
      );
    }

    const overrides = await readStockOverrides();

    if (body.variantId) {
      overrides.variants[body.variantId] = body.inStock;
    } else if (body.productId) {
      overrides.products[body.productId] = body.inStock;
    }

    await writeStockOverrides(overrides);

    if (body.wcProductId) {
      await updateWooCommerceStockStatus({
        wcProductId: body.wcProductId,
        wcVariationId: body.wcVariationId,
        inStock: body.inStock,
      });
    }

    const products = await getProducts();
    return NextResponse.json({ success: true, products });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Failed to update stock.",
      },
      { status: 500 }
    );
  }
}
