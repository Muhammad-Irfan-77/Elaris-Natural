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
      eyebrow: "FARM-TO-JAR PROCESS",
      headline: isBuffalo
        ? "How Our Pure Buffalo Bilona Desi Ghee Is Made"
        : "How Our Pure Cow Bilona Desi Ghee Is Made",
      summary:
        "From lush green pastures and fresh milk to hand-churned makhan, slow simmering, and your sealed Elaris jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Lush Green Pastures",
          subtitle: "Natural Grass-Fed Dairy Farms",
          caption: isBuffalo
            ? "Healthy dairy buffaloes raised on clean natural fodder in green Pakistani pastures — zero hormones or synthetic boosters."
            : "Healthy Sahiwal dairy cows grazing freely in lush green Pakistani pastures — fresh, nutrient-rich milk every morning.",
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
      eyebrow: "HIVE-TO-JAR PROCESS",
      headline: `How Our ${product.title.split("|")[0].trim()} Is Harvested`,
      summary:
        "From wild mountain blossom apiaries and golden honeycomb frames to cold raw extraction and purity-verified sealing.",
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
          title: "Golden Honeycomb Harvest",
          subtitle: "Naturally Capped Raw Frames",
          caption:
            "Beekeepers carefully lift mature, naturally capped golden honeycomb frames straight from the hive — rich in live enzymes and pollen.",
          image: "/images/process/honey-2-comb.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: isNutsHoney
            ? "Whole Roasted Dry Fruits Infusion"
            : "Cold Raw Extraction & Fine Straining",
          subtitle: isNutsHoney
            ? "Almonds, Walnuts, Cashews & Pistachios"
            : "Unheated, Thick & Unadulterated",
          caption: isNutsHoney
            ? "Hand-sorted crunchy almonds, walnuts, cashews, and pistachios are infused directly into thick raw honey for a daily energy powerhouse."
            : "Cold-extracted without high heat and gently strained through fine mesh — preserving natural golden clarity, thickness, and aroma.",
          image: isNutsHoney
            ? "/images/process/nuts-2-assorted.jpg"
            : "/images/process/honey-3-extract.jpg",
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Sealed Airtight Glass Jar",
          subtitle: "Fresh Harvest to Your Home",
          caption:
            "Moisture & HMF purity verified, packed in leakproof food-grade jars, and dispatched nationwide across Pakistan.",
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
      eyebrow: "OASIS-TO-BOX PROCESS",
      headline: "From Sacred Date Palm Groves to Your Gift Box",
      summary:
        "Authentic Madina Ajwa, Saudi Mabroom & Irani Mazafati dates — naturally ripened, sun-cured, hand-graded, and sealed fresh.",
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
          title: "Natural Sun-Curing & Cold Storage",
          subtitle: "Zero Sugar Glaze or Syrup Wash",
          caption:
            "Naturally cured without any glucose wash or artificial shine, then kept in clean cold-chain storage for melt-in-mouth tenderness.",
          image: "/images/process/dates-2-bowl.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: "Hand-Graded Selection",
          subtitle: "Plump Grade-A Dates Only",
          caption:
            "Every batch is hand-inspected and sorted to ensure uniform plump size, soft texture, and authentic origin taste in every bite.",
          image: "/images/process/dates-3-hand.jpg",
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
      eyebrow: "ORCHARD-TO-PACK PROCESS",
      headline: "From Mountain Orchards to Your Fresh Dry Fruit Pack",
      summary:
        "Fresh-crop harvesting, clean shelling, small-batch roasting, and moisture-lock packing — zero stale stock or cheap fillers.",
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
          title: "Shelling & Small-Batch Grading",
          subtitle: "Whole Crisp Kernels Preserved",
          caption:
            "Carefully shelled and graded for jumbo whole kernels; roasted varieties are dry-roasted in small batches with light sea salt.",
          image: "/images/process/nuts-2-assorted.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: "Triple Quality Inspection",
          subtitle: "Export Grade Crunch & Aroma",
          caption:
            "Every lot is checked for natural oil richness, crispness, and uniform grade before sealing — zero rancid nuts.",
          image: finalImg,
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Moisture-Lock Sealed Pack",
          subtitle: "Orchard Crunch Delivered Nationwide",
          caption:
            "Sealed immediately in airtight pouches to lock in orchard freshness until you open the pack at home.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4500,
        },
      ],
    };
  }

  // 5. Organic Foods — Split cleanly into Oils, Chakki Atta, and Desi Gurr / Shakkar!
  if (product.categorySlug === "organic-foods") {
    const isOil =
      product.slug.includes("oil") || product.title.toLowerCase().includes("oil");
    const isAtta = product.slug.includes("atta");
    const isSesameOil = product.slug.includes("sesame");

    if (isOil) {
      return {
        eyebrow: "SEED-TO-BOTTLE PROCESS",
        headline: isSesameOil
          ? "How Our Cold-Pressed Pure Sesame (Til) Oil Is Extracted"
          : "How Our Wooden-Kolhu Pure Mustard (Sarso) Oil Is Extracted",
        summary:
          "From blooming fields and triple-cleaned seeds to wooden-kolhu cold pressing — zero solvent refining or mineral oil blending.",
        scenes: [
          {
            stepNumber: "01",
            title: isSesameOil
              ? "Clean White Sesame Harvest"
              : "Blooming Yellow Mustard Fields",
            subtitle: isSesameOil
              ? "Pure Desi Safed Til Seeds"
              : "Fertile Punjab Sarson Crop",
            caption: isSesameOil
              ? "Selected white sesame seeds harvested from clean farms and triple-cleaned free of dust and stones before pressing."
              : "Vibrant golden sarson (mustard) crops grown naturally in fertile Pakistani fields and harvested at peak seed maturity.",
            image: isSesameOil
              ? "/images/process/seeds-2-chia.jpg"
              : "/images/process/mustard-1-field.jpg",
            motion: "zoom-in",
            durationMs: 4500,
          },
          {
            stepNumber: "02",
            title: "Traditional Wooden Kolhu Pressing",
            subtitle: "Low-Heat Cold Extraction",
            caption:
              "Seeds are cold-pressed slowly at low temperature in a traditional kolhu to preserve pungent natural aroma, Omega-3, and Vitamin E.",
            image: "/images/process/chakki-kolhu.jpg",
            motion: "pan-right",
            durationMs: 4500,
          },
          {
            stepNumber: "03",
            title: "Natural Gravity Settling",
            subtitle: "Zero Chemicals, Zero Refining",
            caption:
              "Oil is allowed to settle naturally without chemical bleaching, hexane solvents, or artificial fragrance.",
            image: finalImg,
            motion: "pan-left",
            durationMs: 4500,
          },
          {
            stepNumber: "04",
            title: "Leakproof Sealed Bottle",
            subtitle: "Pure Cooking & Massage Oil",
            caption:
              "Bottled fresh in food-grade sealed containers and delivered straight to your kitchen across Pakistan.",
            image: finalImg,
            motion: "zoom-out",
            durationMs: 4500,
          },
        ],
      };
    }

    if (isAtta) {
      return {
        eyebrow: "FIELD-TO-CHAKKI PROCESS",
        headline: "How Our Stone-Ground Khalis Chakki Atta Is Milled",
        summary:
          "From golden ripe wheat fields to slow stone-chakki grinding — whole-grain bran fiber intact, zero maida mixing or bleach.",
        scenes: [
          {
            stepNumber: "01",
            title: "Golden Desi Wheat Harvest",
            subtitle: "Sun-Ripened Whole Wheat Grains",
            caption:
              "Selected whole desi wheat harvested from fertile farms at full golden maturity for naturally sweet, aromatic rotis.",
            image: "/images/process/wheat-1-field.jpg",
            motion: "zoom-in",
            durationMs: 4500,
          },
          {
            stepNumber: "02",
            title: "Triple-Cleaning & Stone Chakki Grinding",
            subtitle: "Slow Cool-Milled Whole Wheat",
            caption:
              "Grains are thoroughly cleaned of dust and stones, then slowly stone-ground so natural bran fiber and nutrients never burn.",
            image: "/images/process/chakki-kolhu.jpg",
            motion: "pan-right",
            durationMs: 4500,
          },
          {
            stepNumber: "03",
            title: "Zero Maida, Zero Chemical Whitening",
            subtitle: "100% Pure Whole-Grain Texture",
            caption:
              "Never stripped of healthy wheat germ or bleached — yielding soft, nutritious rotis that stay tender all day.",
            image: finalImg,
            motion: "pan-left",
            durationMs: 4500,
          },
          {
            stepNumber: "04",
            title: "Freshly Milled Family Bag",
            subtitle: "5kg & 10kg Hygienic Packing",
            caption:
              "Packed fresh right after milling and delivered nationwide straight to your home.",
            image: finalImg,
            motion: "zoom-out",
            durationMs: 4500,
          },
        ],
      };
    }

    // Desi Shakkar & Desi Gurr (Sugarcane -> Kolhu -> Unrefined Jaggery/Shakkar -> Sealed Pack)
    const isGurr = product.slug.includes("gur");
    return {
      eyebrow: "SUGARCANE-TO-PACK PROCESS",
      headline: isGurr
        ? "How Our Chemical-Free Desi Gurr Is Crafted"
        : "How Our Unrefined Desi Shakkar (Brown Sugar) Is Crafted",
      summary:
        "From lush green Punjabi sugarcane fields to fresh juice pressing, open-pan slow boiling with natural okra clarification — zero rang-kaat or sulfur bleach.",
      scenes: [
        {
          stepNumber: "01",
          title: "Lush Green Sugarcane Fields",
          subtitle: "Fresh Winter-Harvest Sugarcane",
          caption:
            "Tall, sweet sugarcane stalks harvested fresh from fertile rural Punjab fields at peak winter sucrose richness.",
          image: "/images/process/sugarcane-1-field.jpg",
          motion: "zoom-in",
          durationMs: 4500,
        },
        {
          stepNumber: "02",
          title: "Fresh Cane Harvest & Juice Pressing",
          subtitle: "Pure Raw Sugarcane Juice (Ganne Ka Ras)",
          caption:
            "Clean stalks are crushed fresh to extract sweet golden sugarcane juice and slow-boiled in traditional open kolhu pans.",
          image: "/images/process/sugarcane-2-harvest.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: isGurr
            ? "Natural Clarification & Hand-Molding"
            : "Natural Cooling & Fine Rubbing",
          subtitle: "Zero Rang-Kaat, Zero Sulfur Bleach",
          caption: isGurr
            ? "Clarified naturally with okra (bhindi) plant extract instead of harsh washing soda, then cooled into rich golden-brown Desi Gurr blocks."
            : "Thickened sugarcane syrup is cooled and hand-rubbed into aromatic, iron-rich Desi Shakkar — a 100% pure alternative to white sugar.",
          image: isGurr
            ? "/images/products/08-desi-gurr.webp"
            : "/images/products/07-desi-shakkar.webp",
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Moisture-Sealed Fresh Pack",
          subtitle: "Clean, Grit-Free Village Sweetness",
          caption:
            "Hygienically packed to lock in aroma and cleanliness — dissolves smoothly in chai, kahwa, and traditional desserts.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4500,
        },
      ],
    };
  }

  // 6. Seeds (Moringa, Chia, White Sesame, Pumpkin Seeds)
  if (product.categorySlug === "seeds") {
    const isMoringa = product.slug.includes("moringa");
    return {
      eyebrow: "FARM-TO-SUPERFOOD PROCESS",
      headline: `How Our ${product.title.split("|")[0].trim()} Is Prepared`,
      summary:
        "Clean farm cultivation, gentle shade-drying, triple-cleaning, and airtight sealing to lock in natural plant nutrients.",
      scenes: [
        {
          stepNumber: "01",
          title: isMoringa
            ? "Organic Moringa Leaf Harvest"
            : "Clean Superfood Seed Harvest",
          subtitle: isMoringa
            ? "Fresh Sohanjna Green Leaves"
            : "Sun-Ripened Nutrient-Rich Crops",
          caption: isMoringa
            ? "Young, tender organic Moringa (Sohanjna) leaves handpicked from clean chemical-free trees at peak chlorophyll potency."
            : "Nutrient-dense superfood seeds harvested cleanly from chemical-free farms for rich natural fiber, Omega-3, and minerals.",
          image: "/images/process/seeds-1-moringa.jpg",
          motion: "zoom-in",
          durationMs: 4500,
        },
        {
          stepNumber: "02",
          title: isMoringa
            ? "Shade-Drying & Fine Stone Milling"
            : "Triple-Cleaning & Fine Sifting",
          subtitle: "Natural Nutrients & Oils Preserved",
          caption: isMoringa
            ? "Leaves are gently shade-dried away from harsh sunlight and finely milled with zero stems or fillers to preserve vibrant green nutrition."
            : "Carefully sifted and triple-cleaned to be 100% stone-free and dust-free — ready for smoothies, water, salads, and daily nutrition.",
          image: "/images/process/seeds-2-chia.jpg",
          motion: "pan-right",
          durationMs: 4500,
        },
        {
          stepNumber: "03",
          title: "Export-Grade Purity Inspection",
          subtitle: "Zero Fillers, Zero Preservatives",
          caption:
            "Every batch is inspected for natural color, freshness, and clean aroma before packing.",
          image: finalImg,
          motion: "pan-left",
          durationMs: 4500,
        },
        {
          stepNumber: "04",
          title: "Airtight Freshness Pack",
          subtitle: "Pure Daily Wellness",
          caption:
            "Sealed in moisture-protected jars & pouches so every spoonful stays fresh and nutrient-rich.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4500,
        },
      ],
    };
  }

  // 7. Family Packages & Hampers (Default)
  return {
    eyebrow: "CURATED HAMPER PROCESS",
    headline: "How Your Elaris Purity Hamper Is Crafted",
    summary:
      "Every item inside this gift box is sourced from its authentic origin — green dairy pastures, wild honey apiaries, and Madina date groves.",
    scenes: [
      {
        stepNumber: "01",
        title: "Green Pastures & Bilona Ghee",
        subtitle: "Farm-Fresh Dairy Purity",
        caption:
          "Pure farm-fresh Bilona Desi Ghee crafted in small batches from grass-fed milk with zero adulteration.",
        image: "/images/process/ghee-1-pasture.jpg",
        motion: "zoom-in",
        durationMs: 4500,
      },
      {
        stepNumber: "02",
        title: "Wild Honey & Superfood Seeds",
        subtitle: "Raw Mountain Harvest",
        caption:
          "Raw unheated honey harvested straight from golden honeycombs, paired with triple-cleaned superfood seeds.",
        image: "/images/process/honey-2-comb.jpg",
        motion: "pan-right",
        durationMs: 4500,
      },
      {
        stepNumber: "03",
        title: "Madina Dates & Mountain Nuts",
        subtitle: "Authentic Origin Selection",
        caption:
          "Handpicked Madina Ajwa dates and crisp fresh-crop dry fruits individually inspected for gift-grade quality.",
        image: "/images/process/dates-oasis.jpg",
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
