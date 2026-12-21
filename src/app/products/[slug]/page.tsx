import React from "react";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { getProductBySlug, getProducts } from "@/lib/woocommerce";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ variant?: string }>;
}) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const [product, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const related = allProducts.filter((p) => p.slug !== product.slug);

  return (
    <ProductDetailClient
      product={product}
      relatedProducts={related}
      initialVariantId={query.variant}
    />
  );
}
