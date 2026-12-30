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

  // 1. Desi Ghee (Cow & Buffalo) — 6 Complete Stages
  if (product.categorySlug === "desi-ghee") {
    const isBuffalo = product.slug.includes("buffalo");
    return {
      eyebrow: "FARM-TO-JAR • 6-STAGE PROCESS",
      headline: isBuffalo
        ? "How Our Pure Buffalo Bilona Desi Ghee Is Made"
        : "How Our Pure Cow Bilona Desi Ghee Is Made",
      summary:
        "Green pastures → fresh morning milk → whole-milk curd & bilona churning → slow simmering in brass handi → lab purity check → sealed jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Lush Green Pastures",
          subtitle: "Grass-Fed Pakistani Dairy Farms",
          caption: isBuffalo
            ? "Healthy dairy buffaloes raised on clean green fodder in open rural pastures — zero hormones or synthetic boosters."
            : "Healthy Sahiwal dairy cows grazing peacefully in lush green Pakistani pastures on natural grass and fodder.",
          image: "/images/process/ghee-1-pasture.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Fresh Morning Pure Milk",
          subtitle: "Collected Raw & Unskimmed",
          caption:
            "Pure, nutrient-rich morning milk is collected fresh in clean vessels — never skimmed or mixed with vegetable fats.",
          image: "/images/process/ghee-milk.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Curd Setting & Bilona Churning",
          subtitle: "Whole Milk Dahi → Wooden Madhani",
          caption:
            "Milk is naturally cultured overnight into fresh dahi and hand-churned with a traditional wooden madhani in earthen matkas to lift pure makhan.",
          image: "/images/process/ghee-2-bilona.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Slow Low-Flame Simmering",
          subtitle: "Clarifying in Heavy Brass Handi",
          caption:
            "Fresh white makhan is slow-simmered over gentle flame until golden danedar clarified ghee develops its authentic village aroma.",
          image: "/images/process/ghee-3-simmer.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Danedar Cooling & Purity Test",
          subtitle: "Zero Preservatives, Zero Adulteration",
          caption:
            "Naturally cooled to form rich grainy (danedar) texture and batch-tested for 100% purity before packing.",
          image: finalImg,
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Leakproof Elaris Jar",
          subtitle: "Freshly Packed for Your Family",
          caption:
            "Hygienically sealed in food-grade leakproof jars and delivered nationwide across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // 2. Pure Honey (Sidr/Beri, Acacia, Robinia, Nuts Honey) — 6 Complete Stages
  if (product.categorySlug === "honey") {
    const isNutsHoney = product.slug.includes("nuts");
    return {
      eyebrow: "HIVE-TO-JAR • 6-STAGE PROCESS",
      headline: `How Our ${product.title.split("|")[0].trim()} Is Harvested`,
      summary:
        "Wild mountain blossom valleys → natural bee nectar collection → capped honeycomb harvest → cold raw extraction → fine straining → sealed glass jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Wild Blossom Valleys & Apiaries",
          subtitle: "Pristine Northern Hills & Forests",
          caption:
            "Wooden bee boxes are placed among wild Sidr (Beri), Phulai (Acacia), and white mountain blossoms during peak natural bloom.",
          image: "/images/process/honey-1-apiary.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Naturally Capped Golden Combs",
          subtitle: "Zero Sugar-Syrup Feeding",
          caption:
            "Bees naturally ripen floral nectar inside wax cells and seal them with beeswax caps — harvested only when fully mature.",
          image: "/images/process/honey-2-comb.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Cold Raw Honey Extraction",
          subtitle: "Zero High-Heat Pasteurization",
          caption:
            "Golden honeycomb frames are cold-spun without heat so live enzymes, natural pollen, and rich aroma remain 100% intact.",
          image: "/images/process/honey-3-extract.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: isNutsHoney
            ? "Whole Orchard Dry Fruits Selection"
            : "Fine Mesh Straining",
          subtitle: isNutsHoney
            ? "Almonds, Walnuts, Cashews & Pistachios"
            : "Clean, Thick & Unfiltered",
          caption: isNutsHoney
            ? "Crunchy whole almonds, walnut kernels, cashews, and pistachios are freshly sorted from peak-season orchard harvests."
            : "Gently gravity-strained through fine food-grade mesh to remove wax bits while keeping natural thickness and pollen.",
          image: isNutsHoney
            ? "/images/process/orchard-harvest.jpg"
            : "/images/process/honey-3-extract.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: isNutsHoney
            ? "Slow Infusion in Pure Raw Honey"
            : "Moisture & HMF Purity Check",
          subtitle: isNutsHoney
            ? "Hand-Packed Energy Powerhouse"
            : "Lab-Verified Raw Authenticity",
          caption: isNutsHoney
            ? "Whole roasted dry fruits are gently infused into thick raw honey with zero glucose syrup or artificial glaze."
            : "Every batch is checked for natural moisture balance, HMF purity, and authentic floral taste before sealing.",
          image: isNutsHoney ? "/images/process/nuts-2-assorted.jpg" : finalImg,
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Airtight Elaris Glass Jar",
          subtitle: "Pure Nature to Your Table",
          caption:
            "Packed in tamper-sealed leakproof glass jars and delivered fresh to homes across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // 3. Dates & Duo Plan — 6 Complete Stages
  if (product.categorySlug === "dates" || product.categorySlug === "duo-plan") {
    return {
      eyebrow: "OASIS-TO-BOX • 6-STAGE PROCESS",
      headline: "From Sacred Date Palm Groves to Your Gift Box",
      summary:
        "Heritage palm groves → natural sun-ripening → hand harvesting → clean cold-chain storage → grade-A hand sorting → sealed gift box.",
      scenes: [
        {
          stepNumber: "01",
          title: "Heritage Date Palm Groves",
          subtitle: "Madina Sharif, Saudi & Iranian Oases",
          caption:
            "Grown in sun-drenched heritage palm groves where warm desert climate naturally builds rich caramel sweetness.",
          image: "/images/process/dates-oasis.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Natural Tree-Ripening & Picking",
          subtitle: "Harvested at Peak Softness",
          caption:
            "Clusters of dark Ajwa, golden Mabroom, and juicy Mazafati dates are handpicked right at natural maturity.",
          image: "/images/process/dates-2-bowl.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Natural Sun-Curing",
          subtitle: "Zero Glucose Glaze or Sugar Syrup",
          caption:
            "Cured cleanly without artificial oil shine or added sugar coating so every date keeps its authentic origin flavor.",
          image: "/images/process/dates-2-bowl.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Hygienic Cleaning & Cold Chain",
          subtitle: "Freshness & Softness Locked In",
          caption:
            "Gently dry-cleaned and stored in temperature-controlled cold rooms to preserve tender melt-in-mouth texture.",
          image: "/images/process/dates-3-hand.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Hand-Graded Jumbo Selection",
          subtitle: "Only Plump Grade-A Dates Pass",
          caption:
            "Each batch is individually inspected by hand so every box contains uniform, plump, spotless dates.",
          image: finalImg,
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Freshness-Sealed Elaris Gift Box",
          subtitle: "Ready for Daily Sunnah & Gifting",
          caption:
            "Sealed cleanly in protective Elaris boxes and delivered fresh nationwide across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // 4. Dry Fruits — 6 Complete Stages
  if (product.categorySlug === "dry-fruits") {
    return {
      eyebrow: "ORCHARD-TO-PACK • 6-STAGE PROCESS",
      headline: "From Mountain Orchards to Your Fresh Dry Fruit Pack",
      summary:
        "Mountain orchards → peak harvest → clean shelling → small-batch prep → triple quality sorting → moisture-lock Elaris pack.",
      scenes: [
        {
          stepNumber: "01",
          title: "Sun-Drenched Mountain Orchards",
          subtitle: "Fresh Seasonal Nut Crops",
          caption:
            "Sourced directly from peak-season almond, walnut, cashew, and Irani Akbari pistachio orchards.",
          image: "/images/process/orchard-harvest.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Peak Harvest & Natural Drying",
          subtitle: "Zero Stale Warehouse Stock",
          caption:
            "Harvested fresh and naturally dried to preserve crisp crunch and rich heart-healthy natural oils.",
          image: "/images/process/orchard-harvest.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Careful Shelling & Kernel Grading",
          subtitle: "Jumbo Whole Kernels Preserved",
          caption:
            "Carefully shelled to keep whole crisp halves intact with minimal broken pieces or dust.",
          image: "/images/process/nuts-2-assorted.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Small-Batch Dry Roasting / Prep",
          subtitle: "Light Sea Salt or Pure Raw",
          caption:
            "Roasted varieties are slow-roasted in small batches with light salt; raw varieties stay 100% natural and unroasted.",
          image: "/images/process/nuts-2-assorted.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Triple Quality Inspection",
          subtitle: "Export Grade Aroma & Crunch",
          caption:
            "Every lot is hand-checked for sweetness, crunch, and zero rancidity before entering packaging.",
          image: finalImg,
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Moisture-Lock Pack",
          subtitle: "Orchard Freshness to Your Door",
          caption:
            "Sealed immediately in freshness-lock Elaris pouches so every bite stays crunchy.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // 5. Organic Foods — Complete 6-Stage Journeys for Oils, Chakki Atta, and Desi Gurr / Shakkar!
  if (product.categorySlug === "organic-foods") {
    const isOil =
      product.slug.includes("oil") || product.title.toLowerCase().includes("oil");
    const isAtta = product.slug.includes("atta");
    const isSesameOil = product.slug.includes("sesame");

    if (isOil) {
      return {
        eyebrow: "SEED-TO-BOTTLE • 6-STAGE PROCESS",
        headline: isSesameOil
          ? "How Our Cold-Pressed Pure Sesame (Til) Oil Is Extracted"
          : "How Our Wooden-Kolhu Pure Mustard (Sarso) Oil Is Extracted",
        summary:
          "Blooming fields → seed harvesting → triple cleaning → wooden kolhu cold pressing → natural gravity settling → sealed bottle.",
        scenes: [
          {
            stepNumber: "01",
            title: isSesameOil
              ? "Clean White Sesame Farms"
              : "Blooming Yellow Mustard Fields",
            subtitle: isSesameOil
              ? "Pure Desi Safed Til Crop"
              : "Fertile Punjab Sarson Fields",
            caption: isSesameOil
              ? "Pure white sesame crops grown naturally in clean Pakistani fields for high natural Vitamin E and sesamol."
              : "Vibrant golden sarson (mustard) fields blooming across rural Punjab — harvested at peak oil richness.",
            image: isSesameOil
              ? "/images/process/seeds-2-chia.jpg"
              : "/images/process/mustard-1-field.jpg",
            motion: "zoom-in",
            durationMs: 4000,
          },
          {
            stepNumber: "02",
            title: "Seed Harvesting & Sun-Drying",
            subtitle: "Peak-Maturity Oil Seeds",
            caption:
              "Mature seed pods are harvested and sun-dried naturally to bring moisture to the ideal cold-pressing level.",
            image: isSesameOil
              ? "/images/process/seeds-2-chia.jpg"
              : "/images/process/mustard-1-field.jpg",
            motion: "pan-right",
            durationMs: 4000,
          },
          {
            stepNumber: "03",
            title: "Triple Seed Cleaning",
            subtitle: "Zero Dust, Zero Stones",
            caption:
              "Seeds are thoroughly sifted and cleaned so only pure, whole oil seeds enter the wooden press.",
            image: "/images/process/seeds-2-chia.jpg",
            motion: "pan-left",
            durationMs: 4000,
          },
          {
            stepNumber: "04",
            title: "Wooden Kolhu Cold-Pressing",
            subtitle: "Slow Low-Heat Extraction",
            caption:
              "Crushed slowly in a traditional wooden kolhu without high heat or hexane solvents — locking in pungent aroma and Omega-3.",
            image: "/images/process/chakki-kolhu.jpg",
            motion: "zoom-in",
            durationMs: 4000,
          },
          {
            stepNumber: "05",
            title: "Natural Gravity Settling",
            subtitle: "Zero Chemical Refining or Bleaching",
            caption:
              "Allowed to settle naturally in clean vessels for pure golden clarity with zero mineral oil mixing.",
            image: finalImg,
            motion: "pan-right",
            durationMs: 4000,
          },
          {
            stepNumber: "06",
            title: "Leakproof Sealed Elaris Bottle",
            subtitle: "Pure Cooking & Massage Oil",
            caption:
              "Packed fresh in food-grade sealed bottles and delivered nationwide across Pakistan.",
            image: finalImg,
            motion: "zoom-out",
            durationMs: 4000,
          },
        ],
      };
    }

    if (isAtta) {
      return {
        eyebrow: "FIELD-TO-CHAKKI • 6-STAGE PROCESS",
        headline: "How Our Stone-Ground Khalis Chakki Atta Is Milled",
        summary:
          "Golden wheat fields → grain harvesting → washing & triple cleaning → slow stone chakki grinding → whole-grain bran check → fresh bag.",
        scenes: [
          {
            stepNumber: "01",
            title: "Golden Desi Wheat Fields",
            subtitle: "Sun-Ripened Farm Harvest",
            caption:
              "Pure desi wheat grown in fertile Pakistani soil and ripened naturally under golden spring sunshine.",
            image: "/images/process/wheat-1-field.jpg",
            motion: "zoom-in",
            durationMs: 4000,
          },
          {
            stepNumber: "02",
            title: "Grain Harvesting & Selection",
            subtitle: "Plump Whole Wheat Grains",
            caption:
              "Selected full-bodied desi wheat grains chosen specifically for soft, aromatic everyday rotis.",
            image: "/images/process/wheat-1-field.jpg",
            motion: "pan-right",
            durationMs: 4000,
          },
          {
            stepNumber: "03",
            title: "Triple Cleaning & Washing",
            subtitle: "100% Stone-Free & Dust-Free",
            caption:
              "Every batch of wheat is thoroughly washed, cleaned, and sun-dried before reaching the stone mill.",
            image: "/images/process/seeds-2-chia.jpg",
            motion: "pan-left",
            durationMs: 4000,
          },
          {
            stepNumber: "04",
            title: "Slow Stone Chakki Grinding",
            subtitle: "Cool-Milled Traditional Process",
            caption:
              "Ground slowly between traditional stones so the flour stays cool and natural wheat nutrients never burn.",
            image: "/images/process/chakki-kolhu.jpg",
            motion: "zoom-in",
            durationMs: 4000,
          },
          {
            stepNumber: "05",
            title: "Whole-Grain Bran Preserved",
            subtitle: "Zero Maida, Zero Chemical Bleach",
            caption:
              "Natural choker (bran fiber) and wheat germ stay intact — keeping rotis soft, filling, and easy to digest.",
            image: finalImg,
            motion: "pan-right",
            durationMs: 4000,
          },
          {
            stepNumber: "06",
            title: "Freshly Packed Elaris Atta Bag",
            subtitle: "5kg & 10kg Hygienic Family Bags",
            caption:
              "Milled in fresh batches and packed immediately for fast delivery to your doorstep.",
            image: finalImg,
            motion: "zoom-out",
            durationMs: 4000,
          },
        ],
      };
    }

    // Desi Shakkar & Desi Gurr — EXACT 6 STAGES REQUESTED BY USER:
    // 1. Sugarcane growing -> 2. Cutting -> 3. Juice extraction -> 4. Boiling in big karaha -> 5. Gurr slices / Shakkar rubbing -> 6. Sealed Pack!
    const isGurr = product.slug.includes("gur");
    return {
      eyebrow: "SUGARCANE-TO-PACK • 6-STAGE PROCESS",
      headline: isGurr
        ? "How Our Chemical-Free Desi Gurr Is Crafted"
        : "How Our Unrefined Desi Shakkar (Brown Sugar) Is Crafted",
      summary:
        "Sugarcane growing → fresh cutting → belna juice extraction → slow boiling in wide iron karaha → cooling into Gurr slices / Desi Shakkar → sealed packet.",
      scenes: [
        {
          stepNumber: "01",
          title: "Sugarcane Growing in Green Fields",
          subtitle: "Lush Rural Punjab Plantations",
          caption:
            "Tall, sweet sugarcane stalks grow naturally in fertile Punjabi soil through the season until peak winter sucrose richness.",
          image: "/images/process/sugarcane-1-field.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Fresh Sugarcane Cutting & Bundling",
          subtitle: "Hand-Cut at Morning Harvest",
          caption:
            "Mature sugarcane stalks are hand-cut fresh from the field, stripped of leaves, and bundled straight for the village kolhu.",
          image: "/images/process/sugarcane-2-harvest.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Belna Crushing & Fresh Juice Extraction",
          subtitle: "Pure Raw Ganne Ka Ras",
          caption:
            "Freshly cut sugarcane stalks are fed into the traditional belna crusher to extract pure, foaming golden-green sugarcane juice.",
          image: "/images/process/sugarcane-3-juice.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Slow Boiling in Wide Iron Karaha",
          subtitle: "Natural Okra Clarification — Zero Chemicals",
          caption:
            "Fresh juice is slow-boiled in a large open iron karaha over an earthen furnace, clarified naturally with okra (bhindi) extract — zero rang-kaat or sulfur bleach.",
          image: "/images/process/sugarcane-4-karahi.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: isGurr
            ? "Cooling & Cutting Golden Gurr Slices"
            : "Cooling & Hand-Rubbing Fine Desi Shakkar",
          subtitle: isGurr
            ? "Pure Artisanal Jaggery Blocks"
            : "Aromatic Unrefined Brown Sugar",
          caption: isGurr
            ? "Thickened golden caramel syrup is poured onto cooling trays and hand-shaped into rich, chemical-free Desi Gurr blocks and slices."
            : "Rich golden syrup is cooled and hand-rubbed with wooden paddles into fine, grit-free, mineral-rich Desi Shakkar.",
          image: isGurr
            ? "/images/products/08-desi-gurr.webp"
            : "/images/products/07-desi-shakkar.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Moisture-Lock Elaris Packet",
          subtitle: "Clean Village Sweetness to Your Home",
          caption:
            "Hygienically weighed and sealed into airtight Elaris packs so every spoonful stays fresh, aromatic, and pure.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // 6. Seeds (Moringa, Chia, White Sesame, Pumpkin Seeds) — 6 Complete Stages
  if (product.categorySlug === "seeds") {
    const isMoringa = product.slug.includes("moringa");
    return {
      eyebrow: "FARM-TO-SUPERFOOD • 6-STAGE PROCESS",
      headline: `How Our ${product.title.split("|")[0].trim()} Is Prepared`,
      summary:
        "Organic cultivation → hand harvesting → natural shade-drying → gentle milling / sifting → purity check → airtight pack.",
      scenes: [
        {
          stepNumber: "01",
          title: isMoringa
            ? "Organic Moringa (Sohanjna) Groves"
            : "Clean Chemical-Free Seed Farms",
          subtitle: "Natural Sun & Fertile Soil",
          caption: isMoringa
            ? "Tender organic Moringa trees grown naturally without synthetic sprays for maximum chlorophyll and iron."
            : "Nutrient-rich superfood crops cultivated cleanly for peak Omega-3, zinc, calcium, and plant protein.",
          image: "/images/process/seeds-1-moringa.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: isMoringa
            ? "Hand-Picking Fresh Green Leaves"
            : "Peak-Maturity Seed Harvesting",
          subtitle: "Selected Young & Potent Harvest",
          caption: isMoringa
            ? "Only young, vibrant green Moringa leaves are hand-picked and washed cleanly — zero woody stems."
            : "Mature seeds are harvested cleanly at full nutritional ripeness.",
          image: "/images/process/seeds-1-moringa.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Natural Shade-Drying",
          subtitle: "Vitamins & Chlorophyll Protected",
          caption:
            "Gently shade-dried away from harsh heat so natural color, antioxidants, and healthy oils stay intact.",
          image: "/images/process/seeds-2-chia.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: isMoringa
            ? "Fine Low-Heat Stone Milling"
            : "Triple-Cleaning & Fine Sifting",
          subtitle: "100% Stone-Free & Dust-Free",
          caption: isMoringa
            ? "Finely stone-milled into silky green leaf powder that blends effortlessly in water, smoothies, and tea."
            : "Triple-sifted and cleaned to export grade — zero grit, stones, or impurities.",
          image: "/images/process/seeds-2-chia.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Purity & Freshness Check",
          subtitle: "Zero Fillers, Zero Preservatives",
          caption:
            "Every batch is inspected for vibrant natural color, fresh aroma, and 100% single-ingredient purity.",
          image: finalImg,
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Elaris Superfood Pack",
          subtitle: "Daily Wellness Delivered Fresh",
          caption:
            "Sealed in moisture-lock pouches and jars so every spoonful keeps its full natural power.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // 7. Family Packages & Hampers — 6 Complete Stages
  return {
    eyebrow: "CURATED HAMPER • 6-STAGE PROCESS",
    headline: "How Your Elaris Purity Hamper Is Crafted",
    summary:
      "Green dairy pastures → wild honey apiaries → Madina date groves → mountain nut orchards → batch purity check → luxury gift hamper.",
    scenes: [
      {
        stepNumber: "01",
        title: "Green Pastures & Bilona Ghee",
        subtitle: "Farm-Fresh Dairy Purity",
        caption:
          "Pure Bilona Desi Ghee hand-churned from grass-fed farm milk and slow-simmered to golden perfection.",
        image: "/images/process/ghee-1-pasture.jpg",
        motion: "zoom-in",
        durationMs: 4000,
      },
      {
        stepNumber: "02",
        title: "Wild Mountain Honey Harvest",
        subtitle: "Raw Unheated Golden Combs",
        caption:
          "100% raw honey cold-extracted straight from naturally capped mountain blossom honeycombs.",
        image: "/images/process/honey-2-comb.jpg",
        motion: "pan-right",
        durationMs: 4000,
      },
      {
        stepNumber: "03",
        title: "Madina & Saudi Date Groves",
        subtitle: "Authentic Origin Khajoor",
        caption:
          "Handpicked Madina Ajwa and Saudi Mabroom dates cured naturally without any sugar glaze.",
        image: "/images/process/dates-oasis.jpg",
        motion: "pan-left",
        durationMs: 4000,
      },
      {
        stepNumber: "04",
        title: "Mountain Orchard Dry Fruits",
        subtitle: "Crisp Fresh-Crop Nuts & Seeds",
        caption:
          "Fresh-crop almonds, walnuts, cashews, pistachios, and triple-cleaned superfood seeds.",
        image: "/images/process/orchard-harvest.jpg",
        motion: "zoom-in",
        durationMs: 4000,
      },
      {
        stepNumber: "05",
        title: "Batch-by-Batch Purity Verification",
        subtitle: "Every Jar Individually Checked",
        caption:
          "Every jar and pouch is checked for aroma, freshness, and leakproof seal integrity before boxing.",
        image: "/images/process/ghee-3-simmer.jpg",
        motion: "pan-right",
        durationMs: 4000,
      },
      {
        stepNumber: "06",
        title: "Ready-to-Gift Elaris Hamper Box",
        subtitle: "Delivered Nationwide Across Pakistan",
        caption:
          "Cushioned and packed with care for families, elders, Ramadan, Eid, and corporate gifting.",
        image: finalImg,
        motion: "zoom-out",
        durationMs: 4000,
      },
    ],
  };
}
