import type { Product } from "@/types/store";

export interface ProcessScene {
  stepNumber: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  motion: "zoom-in" | "pan-right" | "pan-left" | "zoom-out";
  durationMs: number;
}

export interface ProductProcessStory {
  eyebrow: string;
  headline: string;
  summary: string;
  scenes: ProcessScene[];
}

export function getProductProcessStory(product: Product): ProductProcessStory {
  const finalImg =
    product.images[0] || "/images/products/01-pure-beri-honey.webp";

  // 1. Desi Ghee (Cow & Buffalo)
  if (product.categorySlug === "desi-ghee") {
    const isBuffalo = product.slug.includes("buffalo");
    return {
      eyebrow: "FARM-TO-JAR PROCESS FILM",
      headline: isBuffalo
        ? "How Our Pure Buffalo Bilona Desi Ghee Is Made"
        : "How Our Pure Cow Bilona Desi Ghee Is Made",
      summary:
        "Watch the complete traditional journey — from lush green pastures and fresh milk to hand-churned makhan, slow simmering, and your sealed Elaris jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Lush Green Pastures",
          subtitle: "Natural Grass-Fed Dairy Farms",
          caption: isBuffalo
            ? "Healthy dairy buffaloes raised on clean natural fodder in green Pakistani pastures — zero hormones or synthetic boosters."
            : "Healthy Sahiwal dairy cows grazing freely in lush green Pakistani pastures — fresh, nutrient-rich A2-style milk every morning.",
          image: "/images/process/ghee-1-pasture.jpg",
          motion: "zoom-in",
          durationMs: 4500,
        },
        {
          stepNumber: "02",
          title: "Traditional Bilona Churning",
          subtitle: "Whole Milk Curd → Wooden Madhani",
          caption:
            "Whole milk is cultured overnight into fresh dahi and hand-churned with a traditional wooden madhani in clay pots to separate creamy makhan.",
          image: "/images/process/ghee-2-bilona.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: "Slow Low-Flame Simmering",
          subtitle: "Golden Danedar Clarified Butter",
          caption:
            "Fresh makhan is gently simmered over low flame until all moisture evaporates, unlocking authentic danedar grain and rich village aroma.",
          image: "/images/process/ghee-3-simmer.jpg",
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Lab-Tested Sealed Jar",
          subtitle: "100% Pure & Ready for Your Table",
          caption:
            "Each batch is checked for purity with zero vegetable oil or preservatives, then hygienically sealed and delivered fresh across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4500,
        },
      ],
    };
  }

  // 2. Pure Honey (Sidr/Beri, Acacia, Robinia, Nuts Honey)
  if (product.categorySlug === "honey") {
    const isNutsHoney = product.slug.includes("nuts");
    return {
      eyebrow: "HIVE-TO-JAR PROCESS FILM",
      headline: `How Our ${product.title.split("|")[0].trim()} Is Harvested`,
      summary:
        "From wild mountain blossom apiaries to cold raw extraction and purity-verified sealing — zero sugar syrup feeding, zero heat pasteurization.",
      scenes: [
        {
          stepNumber: "01",
          title: "Wild Blossom Apiaries",
          subtitle: "Pristine Pakistani Valleys & Hills",
          caption:
            "Wooden bee hives are placed among wild Sidr (Beri), Phulai, and white mountain blossoms during peak natural bloom — never fed artificial sugar.",
          image: "/images/process/honey-1-apiary.jpg",
          motion: "zoom-in",
          durationMs: 4500,
        },
        {
          stepNumber: "02",
          title: "Cold Raw Extraction",
          subtitle: "Live Enzymes & Natural Pollen Preserved",
          caption:
            "Only mature, naturally capped honeycombs are harvested and cold-extracted without high heat so every drop retains its thickness and antioxidants.",
          image: "/images/elaris-hero-banner.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: isNutsHoney
            ? "Whole Roasted Dry Fruits Infusion"
            : "Fine Mesh Straining & Moisture Check",
          subtitle: isNutsHoney
            ? "Almonds, Walnuts, Cashews & Pistachios"
            : "Clean, Unfiltered & Unadulterated",
          caption: isNutsHoney
            ? "Hand-sorted crunchy almonds, walnuts, cashews, and pistachios are infused directly into thick raw honey for a daily energy powerhouse."
            : "Gently strained through fine food-grade mesh and verified for natural moisture & HMF purity — zero glucose syrup or chemical additives.",
          image: isNutsHoney ? "/images/process/orchard-harvest.jpg" : finalImg,
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Sealed Airtight Glass Jar",
          subtitle: "Fresh Harvest to Your Home",
          caption:
            "Packed in leakproof, food-grade jars with batch seal protection and dispatched nationwide across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4500,
        },
      ],
    };
  }

  // 3. Dates & Duo Plan
  if (product.categorySlug === "dates" || product.categorySlug === "duo-plan") {
    return {
      eyebrow: "OASIS-TO-BOX PROCESS FILM",
      headline: "From Sacred Date Palm Groves to Your Gift Box",
      summary:
        "See how our authentic Madina Ajwa, Saudi Mabroom & Irani Mazafati dates are naturally ripened, cold-stored, and hand-graded.",
      scenes: [
        {
          stepNumber: "01",
          title: "Authentic Palm Groves",
          subtitle: "Madina Sharif, Saudi & Iranian Oases",
          caption:
            "Harvested at peak natural ripeness from heritage date palm orchards where warm desert sun develops deep caramel sweetness naturally.",
          image: "/images/process/dates-oasis.jpg",
          motion: "zoom-in",
          durationMs: 4500,
        },
        {
          stepNumber: "02",
          title: "Zero Sugar Glaze Processing",
          subtitle: "100% Natural Ripening & Cold Chain",
          caption:
            "Naturally cured without any glucose wash, oil shine, or artificial syrup, then kept in clean cold-chain storage for peak tenderness.",
          image: "/images/process/orchard-harvest.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: "Hand-Graded Selection",
          subtitle: "Plump Grade-A Dates Only",
          caption:
            "Every box is hand-sorted to ensure uniform plump size, soft texture, and authentic origin taste in every bite.",
          image: finalImg,
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Freshness-Sealed Gift Box",
          subtitle: "Ideal for Daily Sunnah & Gifting",
          caption:
            "Sealed cleanly in protective Elaris packaging so your dates arrive fresh, soft, and ready to serve.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4500,
        },
      ],
    };
  }

  // 4. Dry Fruits
  if (product.categorySlug === "dry-fruits") {
    return {
      eyebrow: "ORCHARD-TO-PACK PROCESS FILM",
      headline: "From Mountain Orchards to Your Fresh Dry Fruit Pack",
      summary:
        "Fresh-crop harvesting, careful shelling, small-batch roasting, and triple quality sorting — zero stale stock or cheap fillers.",
      scenes: [
        {
          stepNumber: "01",
          title: "Peak-Season Orchard Harvest",
          subtitle: "Fresh Crop Whole Nuts",
          caption:
            "Handpicked directly from fresh seasonal harvests for naturally sweet crunch, rich healthy oils, and zero bitterness.",
          image: "/images/process/orchard-harvest.jpg",
          motion: "zoom-in",
          durationMs: 4500,
        },
        {
          stepNumber: "02",
          title: "Clean Shelling & Small-Batch Prep",
          subtitle: "Whole Crisp Kernels Preserved",
          caption:
            "Carefully shelled and graded to minimize broken pieces; roasted varieties are dry-roasted in small batches with light sea salt.",
          image: "/images/process/chakki-kolhu.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: "Hygienic Quality Inspection",
          subtitle: "Triple-Sorted Export Grade",
          caption:
            "Every batch is inspected for crispness, aroma, and uniform grade before packing — zero rancid nuts.",
          image: finalImg,
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Moisture-Lock Sealed Pack",
          subtitle: "Orchard Crunch Delivered Nationwide",
          caption:
            "Sealed immediately in airtight pouches to lock in natural freshness until you open the pack at home.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4500,
        },
      ],
    };
  }

  // 5. Organic Foods (Shakkar, Gurr, Chakki Atta, Sarso Oil, Sesame Oil)
  if (product.categorySlug === "organic-foods") {
    const isOil =
      product.slug.includes("oil") || product.title.toLowerCase().includes("oil");
    const isAtta = product.slug.includes("atta");
    return {
      eyebrow: "FARM-TO-KITCHEN PROCESS FILM",
      headline: isOil
        ? "How Our Wooden-Kolhu Cold-Pressed Oil Is Extracted"
        : isAtta
        ? "How Our Stone-Ground Khalis Chakki Atta Is Milled"
        : "How Our Chemical-Free Desi Gurr & Shakkar Are Crafted",
      summary:
        "100% traditional village craftsmanship — zero bleaching chemicals, zero solvent refining, zero adulteration.",
      scenes: [
        {
          stepNumber: "01",
          title: "Fertile Countryside Harvest",
          subtitle: "Clean Desi Farm Crops",
          caption: isOil
            ? "Pure desi mustard and white sesame seeds harvested from clean farms and triple-cleaned before pressing."
            : isAtta
            ? "Selected whole desi wheat grains triple-cleaned and washed free of dust and stones before milling."
            : "Fresh winter-harvest sugarcane stalks harvested straight from Punjab farms and pressed immediately.",
          image: "/images/process/ghee-1-pasture.jpg",
          motion: "zoom-in",
          durationMs: 4500,
        },
        {
          stepNumber: "02",
          title: isOil
            ? "Traditional Wooden Kolhu Pressing"
            : isAtta
            ? "Slow Stone Chakki Grinding"
            : "Open-Pan Kolhu Slow Boiling",
          subtitle: isOil
            ? "Low-Heat Cold Extraction"
            : isAtta
            ? "Whole-Grain Bran Fiber Intact"
            : "Naturally Clarified with Okra Extract",
          caption: isOil
            ? "Seeds are cold-pressed slowly at low temperature to preserve pungent natural aroma, Omega-3, and Vitamin E."
            : isAtta
            ? "Slow stone-grinding keeps flour cool so natural nutrients, aroma, and soft-roti fiber stay intact."
            : "Fresh sugarcane juice is slow-boiled in traditional open pans without rang-kaat, washing soda, or sulfur bleach.",
          image: "/images/process/chakki-kolhu.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: "Natural Settling & Purity Check",
          subtitle: "Zero Chemicals, Zero Bleaching",
          caption:
            "Allowed to settle and cool naturally so authentic color, minerals, and clean village taste shine through.",
          image: "/images/elaris-hero-banner.jpg",
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Fresh Batch Sealed Packing",
          subtitle: "Direct to Your Kitchen",
          caption:
            "Packed fresh in airtight bags or leakproof bottles and delivered straight to your doorstep across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4500,
        },
      ],
    };
  }

  // 6. Seeds (Moringa, Chia, White Sesame, Pumpkin Seeds)
  if (product.categorySlug === "seeds") {
    return {
      eyebrow: "FARM-TO-SUPERFOOD PROCESS FILM",
      headline: `How Our ${product.title.split("|")[0].trim()} Is Prepared`,
      summary:
        "Clean farm sourcing, gentle shade-drying, triple-cleaning, and airtight sealing to lock in natural plant nutrients.",
      scenes: [
        {
          stepNumber: "01",
          title: "Clean Farm Cultivation",
          subtitle: "Natural Sun & Fertile Soil",
          caption:
            "Sourced from clean chemical-free farms where leaves and seeds mature naturally for maximum mineral density.",
          image: "/images/process/ghee-1-pasture.jpg",
          motion: "zoom-in",
          durationMs: 4500,
        },
        {
          stepNumber: "02",
          title: "Shade-Drying & Gentle Prep",
          subtitle: "Nutrients & Antioxidants Locked In",
          caption:
            "Gently shade-dried and processed at low temperatures so chlorophyll, Omega-3, zinc, and plant protein remain potent.",
          image: "/images/process/chakki-kolhu.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: "Triple-Cleaned Sorting",
          subtitle: "Stone-Free Export Grade",
          caption:
            "Carefully cleaned and sorted for zero dust, stems, or impurities — ready to enjoy in smoothies, water, or meals.",
          image: "/images/process/orchard-harvest.jpg",
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Airtight Freshness Pack",
          subtitle: "Pure Daily Nutrition",
          caption:
            "Sealed in moisture-protected packs so every spoonful stays fresh, aromatic, and nutrient-rich.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4500,
        },
      ],
    };
  }

  // 7. Family Packages & Hampers (Default)
  return {
    eyebrow: "CURATED HAMPER PROCESS FILM",
    headline: "How Your Elaris Purity Hamper Is Crafted",
    summary:
      "Every item inside this gift box is sourced from its authentic origin — green dairy pastures, wild honey valleys, and Madina date groves.",
    scenes: [
      {
        stepNumber: "01",
        title: "Green Pastures & Wild Apiaries",
        subtitle: "Bilona Desi Ghee & Raw Honey",
        caption:
          "Pure farm-fresh Bilona Desi Ghee and raw mountain honey harvested in small batches with zero adulteration.",
        image: "/images/process/ghee-1-pasture.jpg",
        motion: "zoom-in",
        durationMs: 4500,
      },
      {
        stepNumber: "02",
        title: "Madina Dates & Mountain Orchards",
        subtitle: "Authentic Dates & Fresh Dry Fruits",
        caption:
          "Handpicked Madina Ajwa dates, crisp orchard nuts, and triple-cleaned superfood seeds selected for peak freshness.",
        image: "/images/process/dates-oasis.jpg",
        motion: "pan-right",
        durationMs: 4500,
      },
      {
        stepNumber: "03",
        title: "Batch-by-Batch Purity Verification",
        subtitle: "Traditional Slow Craft",
        caption:
          "Every jar and pouch is individually checked for aroma, seal integrity, and 100% purity before entering your hamper.",
        image: "/images/process/ghee-3-simmer.jpg",
        motion: "pan-left",
        durationMs: 4500,
      },
      {
        stepNumber: "04",
        title: "Ready-to-Gift Elaris Box",
        subtitle: "Delivered Nationwide",
        caption:
          "Cushioned and packed with care for families, elders, Ramadan, Eid, and corporate gifting across Pakistan.",
        image: finalImg,
        motion: "zoom-out",
        durationMs: 4500,
      },
    ],
  };
}
