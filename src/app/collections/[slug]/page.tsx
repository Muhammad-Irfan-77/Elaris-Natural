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
  const aliasMeta: Record<string, { title: string; description: string }> = {
    deals: {
      title: "Family Packages & Duo Deals",
      description:
        "Save on curated Elaris Family Packages, Wellness Gift Boxes, and Madina Dates Duo bundles.",
    },
    "brown-sugar": {
      title: "Desi Shakkar (Brown Sugar)",
      description:
        "Unrefined, chemical-free sugarcane Desi Shakkar rich in natural molasses and iron.",
    },
    gur: {
      title: "Desi Gurr (Pure Jaggery)",
      description:
        "Traditional chemical-free sugarcane Desi Gurr clarified naturally.",
    },
  };
  const title =
    activeCategory?.name || aliasMeta[slug]?.title || "All Pure Organic Products";
  const description =
    activeCategory?.description ||
    aliasMeta[slug]?.description ||
    "Shop 100% pure Honey, Bilona Desi Ghee, Dry Fruits, Dates, Seeds, Desi Shakkar, Desi Gurr, Chakki Atta & Cold-Pressed Oils.";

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
