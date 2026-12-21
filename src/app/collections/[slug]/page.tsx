import React from "react";
import { CollectionBrowser } from "@/components/CollectionBrowser";
import { getCategories, getProducts } from "@/lib/woocommerce";

export const dynamic = "force-dynamic";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [categories, products] = await Promise.all([
    getCategories(),
    getProducts({ categorySlug: slug }),
  ]);

  const activeCategory = categories.find((c) => c.slug === slug);
  const title = activeCategory?.name || "All Pure Organic Products";
  const description =
    activeCategory?.description ||
    "Shop 100% pure Karak Sidr Honey, Bilona Desi Ghee, Unrefined Brown Sugar (Shakkar), and Chemical-Free Organic Gur.";

  return (
    <CollectionBrowser
      title={title}
      description={description}
      activeSlug={slug}
      categories={categories}
      initialProducts={products}
    />
  );
}
