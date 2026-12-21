import { NextResponse } from "next/server";
import { getJazzCashConfig, isJazzCashConfigured } from "@/lib/jazzcash";
import { isWooCommerceConfigured } from "@/lib/woocommerce";

export async function GET() {
  return NextResponse.json({
    ok: true,
    mode: isWooCommerceConfigured() ? "woocommerce" : "demo",
    woocommerceUrlConfigured: Boolean(
      process.env.NEXT_PUBLIC_WC_URL &&
        !process.env.NEXT_PUBLIC_WC_URL.includes("yourdomain.com")
    ),
    jazzcashConfigured: isJazzCashConfigured(),
    jazzcashEnv: getJazzCashConfig().env,
  });
}
