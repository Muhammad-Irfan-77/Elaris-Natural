import { NextResponse } from "next/server";
import { validateCoupon } from "@/lib/woocommerce";

export async function POST(req: Request) {
  const body = (await req.json()) as { code?: string; subtotal?: number };
  const result = validateCoupon(body.code || "", Number(body.subtotal || 0));
  return NextResponse.json(result, { status: result.valid ? 200 : 400 });
}
