import { NextResponse } from "next/server";
import { getProducts } from "@/lib/woocommerce";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const products = await getProducts({ search: q });
  return NextResponse.json({ products: products.slice(0, 8) });
}
