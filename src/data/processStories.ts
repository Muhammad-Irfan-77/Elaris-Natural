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
  const slug = product.slug;

  // ===================== 1. DESI GHEE (COW vs BUFFALO — SEPARATE!) =====================
  if (slug === "desi-cow-ghee") {
    return {
      eyebrow: "COW GHEE • 6-STAGE BILONA PROCESS",
      headline: "How Our Pure Cow Bilona Desi Ghee Is Made",
      summary:
        "Sahiwal cows in green pastures → fresh morning cow milk → whole-milk dahi & wooden bilona → slow simmering in brass handi → golden danedar cooling → sealed jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Sahiwal Cows in Green Pastures",
          subtitle: "Natural Grass-Fed Dairy Farms",
          caption:
            "Healthy Sahiwal dairy cows grazing freely in lush green Pakistani pastures on natural grass — zero hormones or synthetic boosters.",
          image: "/images/process/ghee-1-pasture.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Fresh Morning Cow Milk",
          subtitle: "Pure Unskimmed Whole Milk",
          caption:
            "Nutrient-rich golden cow milk collected fresh every morning in clean vessels — never skimmed or mixed with vegetable fats.",
          image: "/images/process/ghee-milk.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Curd Setting & Bilona Churning",
          subtitle: "Whole Milk Dahi → Wooden Madhani",
          caption:
            "Cow milk is cultured overnight into fresh dahi and hand-churned with a wooden madhani in clay matkas to lift creamy golden makhan.",
          image: "/images/process/ghee-2-bilona.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Slow Low-Flame Simmering",
          subtitle: "Clarifying in Heavy Brass Handi",
          caption:
            "Fresh cow makhan is gently simmered over low flame until rich golden-yellow clarified butter develops its signature danedar aroma.",
          image: "/images/process/ghee-3-simmer.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Golden Danedar Purity Check",
          subtitle: "Lab Verified — Zero Adulteration",
          caption:
            "Naturally cooled to form authentic granular cow ghee texture and verified for 100% purity before packing.",
          image: "/images/products/05-cow-desi-ghee.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Leakproof Elaris Jar",
          subtitle: "Pure Cow Desi Ghee Ready to Serve",
          caption:
            "Hygienically sealed in food-grade jars and delivered fresh nationwide across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "pure-buffalo-ghee") {
    return {
      eyebrow: "BUFFALO GHEE • 6-STAGE BILONA PROCESS",
      headline: "How Our Pure Buffalo Bilona Desi Ghee Is Made",
      summary:
        "Nili-Ravi buffaloes in green pastures → rich whole buffalo milk → curd & wooden bilona churning → slow simmering → creamy ivory-white cooling → sealed jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Nili-Ravi Buffaloes in Green Pastures",
          subtitle: "Traditional Pakistani Dairy Farms",
          caption:
            "Healthy glossy black Pakistani dairy buffaloes raised on clean natural green fodder in open rural pastures.",
          image: "/images/process/buffalo-pasture.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Rich Whole Buffalo Milk",
          subtitle: "Thick, High-Cream Morning Harvest",
          caption:
            "Fresh, naturally thick buffalo milk collected clean every morning with zero skimming or artificial enhancers.",
          image: "/images/process/ghee-milk.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Overnight Dahi & Wooden Madhani",
          subtitle: "Traditional Bilona Makhan Extraction",
          caption:
            "Cultured overnight into thick dahi and churned slowly with a wooden madhani to separate pure creamy white buffalo makhan.",
          image: "/images/process/ghee-2-bilona.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Slow Simmering Over Low Flame",
          subtitle: "Authentic Village Halwa & Paratha Aroma",
          caption:
            "Pure buffalo makhan is slow-heated until moisture evaporates completely, locking in deep nutty flavor and grainy texture.",
          image: "/images/process/ghee-3-simmer.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Creamy Ivory-White Cooling",
          subtitle: "Zero Blending, Zero Preservatives",
          caption:
            "Naturally cools into signature creamy ivory-white buffalo desi ghee — batch-tested for 100% purity.",
          image: "/images/products/06-buffalo-desi-ghee.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Leakproof Elaris Jar",
          subtitle: "Pure Buffalo Desi Ghee Ready to Serve",
          caption:
            "Packed fresh in sealed jars for everyday strength, winter halwas, and parathas across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // ===================== 2. HONEY (4 UNIQUE VARIETIES!) =====================
  if (slug === "sidr-honey") {
    return {
      eyebrow: "SIDR (BERI) HONEY • 6-STAGE PROCESS",
      headline: "How Our 100% Pure Sidr (Beri) Honey Is Harvested",
      summary:
        "Wild Beri/Sidr valleys → brief autumn bloom nectar → naturally capped dark-amber combs → cold raw extraction → moisture & HMF purity check → sealed jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Wild Sidr (Beri) Tree Valleys",
          subtitle: "Seasonal Autumn Beri Bloom",
          caption:
            "Bee boxes are placed exclusively near wild Sidr (Beri) forests during the short autumn flowering season.",
          image: "/images/process/honey-1-apiary.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Naturally Capped Sidr Honeycombs",
          subtitle: "Zero Sugar-Syrup Feeding",
          caption:
            "Bees ripen rich dark-amber Beri nectar naturally and seal each honeycomb cell with pure beeswax.",
          image: "/images/process/sidr-comb-drip.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Cold Unheated Extraction",
          subtitle: "Live Enzymes & Antibacterial Potency",
          caption:
            "Spun gently without heat pasteurization so thick caramel richness and natural antioxidants remain 100% intact.",
          image: "/images/process/honey-3-extract.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Fine Mesh Straining",
          subtitle: "Thick, Raw & Unfiltered",
          caption:
            "Gravity-strained through food-grade fine mesh to remove wax bits while keeping natural pollen and thickness.",
          image: "/images/process/honey-3-extract.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Moisture & HMF Lab Verification",
          subtitle: "100% Khalis Beri Ka Shehad",
          caption:
            "Every harvest batch is checked for natural low moisture and authentic Sidr aroma with zero glucose mixing.",
          image: "/images/products/01-pure-beri-honey.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Airtight Elaris Glass Jar",
          subtitle: "Pure Sidr Honey to Your Table",
          caption:
            "Tamper-sealed in leakproof glass jars and delivered safely across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "pure-acacia-honey") {
    return {
      eyebrow: "ACACIA (PHULAI) HONEY • 6-STAGE PROCESS",
      headline: "How Our Pure Acacia (Phulai / Palosa) Honey Is Harvested",
      summary:
        "Golden Phulai blossom foothills → wild bee foraging → light golden capped combs → cold raw extraction → crystal clarity check → sealed jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Sunlit Phulai & Kikar Blossom Hills",
          subtitle: "Wild Golden Floral Season",
          caption:
            "Hives are stationed among blooming wild Phulai (Acacia / Palosa) blossoms for mild, delicate floral nectar.",
          image: "/images/process/mustard-1-field.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Beekeeper Harvests Light Floral Combs",
          subtitle: "100% Natural Wild Foraging",
          caption:
            "Bees gather pure Phulai blossom nectar naturally with zero artificial sugar feeding.",
          image: "/images/process/honey-2-comb.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Light Golden Acacia Drip",
          subtitle: "Naturally Slow to Crystallize",
          caption:
            "Mature Acacia combs yield a naturally smooth, light-golden honey loved by kids, tea drinkers, and morning warm-water routines.",
          image: "/images/process/acacia-dipper.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Cold Raw Extraction",
          subtitle: "Zero Heat, Pure Floral Sweetness",
          caption:
            "Cold-extracted and gently strained so natural lightness, silky flow, and mild floral aroma stay preserved.",
          image: "/images/process/acacia-dipper.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Clarity & Purity Verification",
          subtitle: "Zero Artificial Sweeteners",
          caption:
            "Batch-tested for pure Kikar / Phulai floral authenticity and natural enzyme freshness.",
          image: "/images/products/02-pure-acacia-honey.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Airtight Elaris Jar",
          subtitle: "Everyday Pure Acacia Honey",
          caption:
            "Packed fresh in leakproof glass jars and dispatched nationwide.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "pure-robinia-honey") {
    return {
      eyebrow: "ROBINIA HONEY • 6-STAGE PROCESS",
      headline: "How Our Pure Robinia (White Blossom) Honey Is Harvested",
      summary:
        "Pristine northern white-blossom valleys → delicate Robinia nectar → capped combs → cold raw extraction → low-GI purity check → sealed jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "White Robinia Blossom Season",
          subtitle: "Safed Phoolon Ka Shehad",
          caption:
            "Harvested from pristine northern mountain valleys where white Robinia locust blossoms bloom briefly each spring.",
          image: "/images/process/robinia-blossom.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Delicate White-Blossom Combs",
          subtitle: "Crystal-Clear Pale Gold Nectar",
          caption:
            "Mature combs naturally filled with soothing, pale-golden Robinia nectar — valued for its silky finish.",
          image: "/images/process/robinia-blossom.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Gentle Cold Extraction",
          subtitle: "Unheated Raw Harvest",
          caption:
            "Extracted cold without high heat so delicate floral notes and natural antioxidants remain untouched.",
          image: "/images/process/acacia-dipper.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Fine Mesh Gravity Straining",
          subtitle: "Silky Liquid Clarity",
          caption:
            "Strained cleanly through food-grade mesh for crystal-clear golden brilliance that stays naturally liquid.",
          image: "/images/products/03-pure-robinia-honey.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Lab-Verified Raw Purity",
          subtitle: "Naturally Gentle & Pure",
          caption:
            "Checked batch-by-batch for authentic Robinia purity with zero sugar syrup or additives.",
          image: "/images/products/03-pure-robinia-honey.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Airtight Elaris Glass Jar",
          subtitle: "Pure Robinia Honey Delivered Fresh",
          caption:
            "Tamper-sealed in glass jars and delivered safely across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "best-nuts-honey") {
    return {
      eyebrow: "NUTS HONEY • 6-STAGE INFUSION PROCESS",
      headline: "How Our Best Nuts Honey (Shehad Mewa) Is Crafted",
      summary:
        "Raw mountain honey harvest → whole almonds → crisp walnut halves → roasted cashews & pista → slow honey-nut infusion → sealed jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Raw Mountain Honey Harvest",
          subtitle: "100% Pure Unfiltered Honey Base",
          caption:
            "Starts with thick, raw mountain honey harvested directly from natural apiaries with zero glucose syrup.",
          image: "/images/process/honey-2-comb.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Whole Sweet California Almonds",
          subtitle: "Hand-Sorted Crisp Badam",
          caption:
            "Whole sweet almond kernels carefully sorted for crunch and zero bitterness.",
          image: "/images/process/almond-only.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Fresh Walnut Kernels & Cashews",
          subtitle: "Akhrot Giri, Kaju & Irani Pista",
          caption:
            "Fresh light-amber walnut halves, whole roasted cashews, and green pistachios prepared in small batches.",
          image: "/images/process/walnut-only.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Balanced Royal Nut Blend",
          subtitle: "Generous Whole Nuts — Zero Fillers",
          caption:
            "Every jar is loaded generously with whole premium dry fruits rather than cheap broken bits.",
          image: "/images/process/nuts-2-assorted.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Slow Raw Honey Infusion",
          subtitle: "Golden Energy Spoon",
          caption:
            "Pure raw golden honey is poured slowly over the dry fruits so every nut coats evenly and stays crisp.",
          image: "/images/process/honey-3-extract.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Hand-Packed Sealed Elaris Jar",
          subtitle: "Ready Daily Winter & Vitality Booster",
          caption:
            "Sealed fresh in airtight glass jars and dispatched nationwide across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // ===================== 3. DRY FRUITS (EACH NUT 100% ITS OWN!) =====================
  if (slug === "american-almonds") {
    return {
      eyebrow: "AMERICAN ALMONDS • 6-STAGE PROCESS",
      headline: "From Almond Orchards to Your Crisp Badam Giri Pack",
      summary:
        "Fresh almond harvest → natural sun-drying → whole kernel shelling → sweet non-bitter sorting → crispness check → airtight pack.",
      scenes: [
        {
          stepNumber: "01",
          title: "Fresh Seasonal Almond Harvest",
          subtitle: "Sweet Nonpareil California Crop",
          caption:
            "Harvested fresh at peak ripeness for naturally sweet, oil-rich almond kernels.",
          image: "/images/process/almond-only.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Natural Sun-Drying",
          subtitle: "Locking In Crisp Crunch",
          caption:
            "Naturally dried to bring moisture down cleanly so every almond stays crisp and aromatic.",
          image: "/images/process/almond-2-raw.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Gentle Whole-Kernel Shelling",
          subtitle: "Uniform Intact Badam Giri",
          caption:
            "Precision-shelled to keep whole almond kernels intact with minimal broken pieces.",
          image: "/images/process/almond-only.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Hand-Sorting Sweet Kernels",
          subtitle: "Zero Bitter Almonds",
          caption:
            "Sorted carefully by size and sweetness — ideal for overnight soaking, daily snacking, and desserts.",
          image: "/images/process/almond-2-raw.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Freshness & Vitamin-E Check",
          subtitle: "Export Grade Quality",
          caption:
            "Checked for fresh sweet nutty aroma and zero stale warehouse stock.",
          image: "/images/products/american-almonds.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Moisture-Lock Pack",
          subtitle: "Fresh Badam Delivered Nationwide",
          caption:
            "Sealed immediately in moisture-lock pouches so every almond stays crisp.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "american-walnuts") {
    return {
      eyebrow: "WALNUT KERNELS • 6-STAGE PROCESS",
      headline: "From Walnut Orchards to Fresh Akhrot Giri Halves",
      summary:
        "Mountain walnut harvest → natural curing → clean shell cracking → light-amber halves sorting → Omega-3 vacuum check → sealed pack.",
      scenes: [
        {
          stepNumber: "01",
          title: "Autumn Walnut Orchard Harvest",
          subtitle: "Fresh Crop Whole Walnuts",
          caption:
            "Whole walnuts harvested fresh under autumn walnut canopies for sweet, non-rancid nutty flavor.",
          image: "/images/process/walnut-only.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Clean Shell Cracking",
          subtitle: "Releasing Light-Amber Akhrot Giri",
          caption:
            "Carefully cracked to free plump, light-golden walnut halves without crushing the delicate kernel.",
          image: "/images/process/walnut-only.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Shell-Free Kernel Sorting",
          subtitle: "Zero Hard Shell Fragments",
          caption:
            "Thoroughly hand-sorted to remove shell fragments and dark bitter pieces.",
          image: "/images/process/walnut-only.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Brain-Boosting Omega-3 Protection",
          subtitle: "Cool Hygienic Storage",
          caption:
            "Stored cool immediately after shelling to protect delicate Omega-3 ALA fatty acids from heat.",
          image: "/images/products/american-walnut-kernels.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Vacuum Freshness Check",
          subtitle: "Crisp & Sweet Every Bite",
          caption:
            "Inspected batch-by-batch for light amber color, fresh crunch, and rich nutty taste.",
          image: "/images/products/american-walnut-kernels.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Freshness Pack",
          subtitle: "Pure Akhrot Giri to Your Door",
          caption:
            "Sealed airtight to keep orchard crunch intact all the way to your home.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "cashew-nuts-kaju") {
    return {
      eyebrow: "ROASTED KAJU • 6-STAGE PROCESS",
      headline: "How Our Roasted & Salted Jumbo Cashews (Kaju) Are Crafted",
      summary:
        "Fresh cashew harvest → jumbo whole shelling → slow copper-pan dry roasting → light sea salt seasoning → crispness check → sealed pack.",
      scenes: [
        {
          stepNumber: "01",
          title: "Fresh Jumbo Cashew Selection",
          subtitle: "Whole Creamy Kaju Grade",
          caption:
            "Only jumbo whole cashew nuts are selected — minimizing broken pieces for buttery crunch.",
          image: "/images/process/cashew-2-bowl.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Clean Peeling & Whole Grading",
          subtitle: "Uniform Plump Cashew Kernels",
          caption:
            "Cleaned and graded by size so every cashew roasts evenly to a golden finish.",
          image: "/images/process/cashew-2-bowl.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Small-Batch Dry Roasting",
          subtitle: "Zero Heavy Frying Oil",
          caption:
            "Slowly dry-roasted in shallow pans in small batches to bring out natural creamy-sweet aroma.",
          image: "/images/process/cashew-only.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Light Sea Salt Seasoning",
          subtitle: "Balanced Namkeen Kaju Crunch",
          caption:
            "Lightly dusted with fine salt while warm for a crisp, irresistible tea-time & guest snack.",
          image: "/images/process/cashew-only.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Cooling & Crispness Check",
          subtitle: "Freshly Roasted Batch",
          caption:
            "Cooled cleanly and checked for golden color and crisp snap before sealing.",
          image: "/images/products/cashew-kaju.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Moisture-Lock Pack",
          subtitle: "Crunchy Namkeen Kaju Delivered Fresh",
          caption:
            "Sealed immediately so every cashew arrives crisp and fresh.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "irani-pista-akbari") {
    return {
      eyebrow: "IRANI AKBARI PISTA • 6-STAGE PROCESS",
      headline: "From Iranian Orchards to Your Jumbo Akbari Pista Pack",
      summary:
        "Iranian pistachio harvest → naturally split open shells → vibrant green kernel grading → light sea-salt roasting → quality check → sealed pack.",
      scenes: [
        {
          stepNumber: "01",
          title: "Authentic Iranian Pistachio Harvest",
          subtitle: "Prized Elongated Akbari Variety",
          caption:
            "Sourced from authentic Grade-A Iranian Akbari pistachio harvests famous for large elongated kernels.",
          image: "/images/process/pistachio-only.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Naturally Split Open Shells",
          subtitle: "Easy-Open Sun-Ripened Pista",
          caption:
            "Ripened naturally on the tree until shells split cleanly open — no artificial cracking needed.",
          image: "/images/process/pistachio-only.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Vibrant Green Kernel Grading",
          subtitle: "Plump, Rich & Aromatic",
          caption:
            "Sorted carefully for large open shells and rich green kernels packed with protein and vitamin B6.",
          image: "/images/products/irani-pista.webp",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Small-Batch Light Salt Roasting",
          subtitle: "Crisp Traditional Namkeen Pista",
          caption:
            "Slow-roasted with a light touch of sea salt to enhance the signature nutty Iranian pistachio aroma.",
          image: "/images/products/irani-pista.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Empty-Shell Removal & Check",
          subtitle: "Maximum Edible Kernels",
          caption:
            "Inspected carefully to remove closed or empty shells so every handful is full of crisp pista.",
          image: "/images/products/irani-pista.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Freshness Pack",
          subtitle: "Royal Irani Pista to Your Home",
          caption:
            "Sealed airtight to preserve crunch and fresh roasted flavor.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // Mixed & Salted Mixed Dry Fruits
  if (product.categorySlug === "dry-fruits") {
    const isSalted = slug.includes("salted");
    return {
      eyebrow: isSalted
        ? "SALTED MIXED DRY FRUITS • 6-STAGE PROCESS"
        : "MIXED DRY FRUITS • 6-STAGE PROCESS",
      headline: isSalted
        ? "How Our Roasted & Salted Mixed Dry Fruits Are Crafted"
        : "How Our Premium Mixed Dry Fruits Are Blended",
      summary:
        "Mountain orchards → sweet almonds → walnut halves → roasted cashews & pista → balanced whole-nut blending → sealed pack.",
      scenes: [
        {
          stepNumber: "01",
          title: "Peak-Season Orchard Harvest",
          subtitle: "Fresh Crop Whole Nuts",
          caption:
            "Every nut in our mix comes from fresh seasonal harvests — zero stale stock or cheap fillers.",
          image: "/images/process/orchard-harvest.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Whole Sweet Almonds Selected",
          subtitle: "Crisp Nonpareil Badam",
          caption:
            "Whole sweet almonds hand-sorted for crunch and natural Vitamin E.",
          image: "/images/process/almond-only.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Fresh Walnut Kernels Added",
          subtitle: "Omega-3 Rich Akhrot Halves",
          caption:
            "Light-amber walnut halves paired for balanced daily brain and heart nutrition.",
          image: "/images/process/walnut-only.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: isSalted
            ? "Small-Batch Dry Roasting & Light Salt"
            : "Whole Cashews & Irani Pista Added",
          subtitle: isSalted
            ? "Crisp Tea-Time Namkeen Mewa"
            : "Balanced Unsalted Royal Blend",
          caption: isSalted
            ? "Whole almonds, cashews, and pistachios slow-roasted in small batches with light sea salt."
            : "Creamy whole cashews and vibrant pistachios blended evenly for natural unsalted energy.",
          image: "/images/process/cashew-only.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Balanced Quality Inspection",
          subtitle: "Even Ratio in Every Pack",
          caption:
            "Checked for uniform nut ratio, crisp crunch, and clean aroma before sealing.",
          image: "/images/process/nuts-2-assorted.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Resealable Elaris Pack",
          subtitle: "Fresh Mewa Delivered Nationwide",
          caption:
            "Sealed airtight to lock in orchard crunch all the way to your doorstep.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // ===================== 4. DATES (EACH VARIETY UNIQUE!) =====================
  if (slug === "premium-madina-ajwa-khajoor") {
    return {
      eyebrow: "MADINA AJWA DATES • 6-STAGE PROCESS",
      headline: "From Madina Sharif Palm Groves to Your Ajwa Box",
      summary:
        "Madina Al-Munawwarah oasis → natural dark-berry ripening → zero sugar glaze curing → plump round Ajwa grading → authenticity check → gift box.",
      scenes: [
        {
          stepNumber: "01",
          title: "Madina Al-Munawwarah Palm Groves",
          subtitle: "Authentic Blessed Saudi Origin",
          caption:
            "Harvested directly from heritage Ajwa palm orchards in Madina Sharif, prized for centuries for Sunnah nutrition.",
          image: "/images/process/dates-oasis.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Natural Dark-Berry Tree Ripening",
          subtitle: "Rich Antioxidant Signature Texture",
          caption:
            "Left on the palm until Ajwa dates reach their iconic dark ebony-brown tone and gentle prune-caramel sweetness.",
          image: "/images/process/dates-2-bowl.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Zero Sugar Glaze or Oil Wash",
          subtitle: "100% Natural Dry-Cleaned Dates",
          caption:
            "Never coated with artificial glucose syrup or shine oil — preserving Ajwa's natural soft ridges and pure taste.",
          image: "/images/process/dates-3-hand.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Plump Round Ajwa Hand-Grading",
          subtitle: "Soft & Fleshy Grade-A Only",
          caption:
            "Individually hand-sorted to select plump, soft, spotless Madina Ajwa dates with rich natural pulp.",
          image: "/images/products/Madina_Ajwa_Dates.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Cold-Chain Freshness Storage",
          subtitle: "Tender Texture Preserved",
          caption:
            "Kept in clean cold storage from Saudi harvest to packing so every Ajwa stays moist and tender.",
          image: "/images/products/Madina_Ajwa_Dates.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Elaris Madina Ajwa Box",
          subtitle: "250g, 500g & 1kg Gift Boxes",
          caption:
            "Packed neatly in protective freshness boxes for daily Sunnah wellness and family gifting.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "premium-saudi-mabroom-khajoor") {
    return {
      eyebrow: "SAUDI MABROOM DATES • 6-STAGE PROCESS",
      headline: "From Saudi Palm Oases to Your Mabroom Khajoor Box",
      summary:
        "Saudi Arabian palm oases → elongated bronze ripening → low-moisture sun curing → slender Lambi Khajoor sorting → kahwa-ready freshness → gift box.",
      scenes: [
        {
          stepNumber: "01",
          title: "Saudi Arabian Date Palm Oases",
          subtitle: "Grade-A Imported Saudi Harvest",
          caption:
            "Cultivated in sunlit Saudi palm groves famous for elongated, slender bronze Mabroom (Lambi Khajoor) dates.",
          image: "/images/process/dates-oasis.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Natural Low-Moisture Sun Curing",
          subtitle: "Firm, Pleasant Toffee Chew",
          caption:
            "Naturally cured in desert air so Mabroom dates develop their signature slender wrinkled skin and mild caramel chew.",
          image: "/images/process/dates-2-bowl.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Zero Added Syrup or Stickiness",
          subtitle: "Clean Dry-Touch Surface",
          caption:
            "100% naturally sweet with zero sticky glucose coating — ideal to serve with Arabic kahwa, tea, or warm milk.",
          image: "/images/process/dates-3-hand.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Slender Long-Grade Hand Sorting",
          subtitle: "Uniform Golden-Bronze Size",
          caption:
            "Hand-graded for uniform elongated shape, clean bronze skin, and zero broken pieces.",
          image: "/images/products/Madina_Mabroom_Dates.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Hygienic Freshness Inspection",
          subtitle: "Premium Saudi Grade A",
          caption:
            "Checked for fresh toffee aroma and clean natural sweetness before boxing.",
          image: "/images/products/Madina_Mabroom_Dates.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Elaris Mabroom Box",
          subtitle: "250g, 500g & 1kg Packs",
          caption:
            "Packed neatly in freshness-sealed boxes and delivered nationwide across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "irani-mazafati-khajoor") {
    return {
      eyebrow: "IRANI MAZAFATI DATES • 6-STAGE PROCESS",
      headline: "From Bam Iranian Palm Groves to Your Fresh Mazafati Box",
      summary:
        "Bam Iranian oasis → peak juicy ripening → gentle hand-picking → cold-chain softness lock → glossy dark sorting → sealed 500g/1kg box.",
      scenes: [
        {
          stepNumber: "01",
          title: "Bam Iranian Date Palm Oases",
          subtitle: "World-Famous Soft Mazafati Origin",
          caption:
            "Harvested from lush Bam Iranian palm gardens renowned for the world's softest, juiciest dark Mazafati dates.",
          image: "/images/process/dates-oasis.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Gentle Hand-Picking at Peak Juiciness",
          subtitle: "Melt-in-Mouth Caramel Pulp",
          caption:
            "Carefully hand-harvested so the delicate thin dark skin stays intact around rich, creamy caramel flesh.",
          image: "/images/process/dates-2-bowl.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Immediate Cold-Chain Storage",
          subtitle: "Natural Moisture Preserved",
          caption:
            "Transferred straight into cool storage with zero added sugar so every date stays fresh, soft, and naturally juicy.",
          image: "/images/process/dates-3-hand.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Soft & Fleshy Layer Sorting",
          subtitle: "Zero Dry or Crushed Dates",
          caption:
            "Hand-layered neatly into boxes to prevent crushing and ensure uniform glossy dark quality.",
          image: "/images/products/Irani_Mazafati_Dates.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Potassium & Quick Energy Purity",
          subtitle: "Ideal for Iftar & Daily Snacking",
          caption:
            "100% pure fruit with natural potassium, iron, and instant energy for the whole family.",
          image: "/images/products/Irani_Mazafati_Dates.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Freshness-Sealed Mazafati Box",
          subtitle: "500g Box & 1kg Family Pack",
          caption:
            "Sealed cleanly and delivered quickly across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // Duo Plan Dates Gift Boxes
  if (product.categorySlug === "duo-plan") {
    return {
      eyebrow: "ROYAL DATES GIFT BOX • 6-STAGE PROCESS",
      headline: "How Our Signature Arabian & Iranian Dates Gift Box Is Curated",
      summary:
        "Madina & Saudi groves → dark Ajwa selection → elongated Mabroom grading → soft Mazafati pairing → freshness check → royal gift box.",
      scenes: [
        {
          stepNumber: "01",
          title: "Heritage Saudi & Iranian Palm Groves",
          subtitle: "Authentic Multi-Origin Harvest",
          caption:
            "Brings together the finest date varieties straight from Madina Sharif, Saudi oases, and Bam Iran.",
          image: "/images/process/dates-oasis.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Madina Ajwa Selection",
          subtitle: "Soft Dark-Berry Sunnah Dates",
          caption:
            "Plump, genuine Madina Ajwa dates hand-selected for rich antioxidant sweetness.",
          image: "/images/products/Madina_Ajwa_Dates.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Saudi Mabroom Grading",
          subtitle: "Chewy Golden-Bronze Lambi Khajoor",
          caption:
            "Slender, naturally sweet Saudi Mabroom dates paired for kahwa and guest serving.",
          image: "/images/products/Madina_Mabroom_Dates.webp",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Zero Sugar Glaze — 100% Pure",
          subtitle: "Cold-Stored Freshness",
          caption:
            "Every variety is naturally cured with zero glucose wash and kept cool for peak softness.",
          image: "/images/process/dates-3-hand.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Elegant Gift Compartment Packing",
          subtitle: "Ready for Ramadan, Eid & Corporate Gifting",
          caption:
            "Neatly arranged in protective freshness boxes so each variety keeps its distinct aroma.",
          image: finalImg,
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Sealed Royal Elaris Dates Hamper",
          subtitle: "Delivered Nationwide Across Pakistan",
          caption:
            "Cushioned and sealed for safe, gift-ready delivery straight to your doorstep.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // ===================== 5. ORGANIC FOODS (EACH PRODUCT UNIQUE!) =====================
  if (slug === "khalis-gandum-chakki-atta") {
    return {
      eyebrow: "CHAKKI ATTA • 6-STAGE ADVANCED MILLING",
      headline: "How Our Stone-Ground Khalis Chakki Atta Is Milled",
      summary:
        "Golden desi wheat fields → grain harvesting → hygienic washing & stone-free cleaning → modern hygienic stone chakki milling → whole-grain bran check → fresh bag.",
      scenes: [
        {
          stepNumber: "01",
          title: "Golden Desi Wheat Fields",
          subtitle: "Sun-Ripened Farm Harvest",
          caption:
            "Selected desi whole wheat grown in fertile Pakistani fields and ripened naturally under golden spring sun.",
          image: "/images/process/wheat-1-field.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Plump Grain Harvesting",
          subtitle: "High-Nutrition Whole Wheat",
          caption:
            "Full-bodied wheat grains harvested cleanly for naturally sweet, soft everyday rotis.",
          image: "/images/process/wheat-1-field.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Hygienic Washing & Stone-Free Cleaning",
          subtitle: "Zero Dust, Zero Grit",
          caption:
            "Wheat grains pass through multi-stage cleaning and washing before entering the mill — 100% clean and stone-free.",
          image: "/images/process/advanced-chakki-mill.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Modern Hygienic Stone Chakki Milling",
          subtitle: "Cool Slow-Speed Grinding",
          caption:
            "Milled in a clean, advanced stainless-steel stone chakki at controlled low temperature so natural wheat nutrients never burn.",
          image: "/images/process/advanced-chakki-mill.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Whole-Grain Bran (Choker) Intact",
          subtitle: "Zero Maida, Zero Chemical Bleach",
          caption:
            "Natural wheat germ and fiber stay untouched — producing soft, nutritious rotis that stay tender all day.",
          image: "/images/products/Khalis-Gandum-Atta.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Freshly Packed Elaris Atta Bag",
          subtitle: "5kg & 10kg Hygienic Family Bags",
          caption:
            "Packed fresh right after milling and delivered straight to your kitchen.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "pure-mustard-oil") {
    return {
      eyebrow: "SARSO OIL • 6-STAGE COLD-PRESS PROCESS",
      headline: "How Our Wooden-Kolhu Pure Mustard (Sarso) Oil Is Extracted",
      summary:
        "Blooming yellow mustard fields → seed harvesting → clean sifting → wooden kolhu cold pressing → natural gravity settling → sealed bottle.",
      scenes: [
        {
          stepNumber: "01",
          title: "Blooming Yellow Mustard Fields",
          subtitle: "Fertile Punjab Sarson Crop",
          caption:
            "Vibrant golden sarson (mustard) fields blooming naturally across rural Punjab at peak oil richness.",
          image: "/images/process/mustard-1-field.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Mustard Seed Harvesting & Drying",
          subtitle: "Peak-Maturity Desi Sarson Seeds",
          caption:
            "Mature mustard pods are harvested and naturally sun-dried for optimal cold-press oil yield.",
          image: "/images/process/mustard-1-field.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Wooden Kolhu Cold-Pressing",
          subtitle: "Low-Heat Slow Extraction",
          caption:
            "Clean mustard seeds are slowly cold-pressed in a traditional wooden kolhu without hexane solvents or high heat.",
          image: "/images/process/chakki-kolhu.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Pungent Natural Aroma Locked In",
          subtitle: "Rich in MUFA & Omega-3",
          caption:
            "Cold extraction preserves authentic sharp sarson aroma ideal for traditional cooking, pickles, and hair/body massage.",
          image: "/images/process/chakki-kolhu.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Natural Gravity Settling",
          subtitle: "Zero Refining or Mineral Oil Mixing",
          caption:
            "Allowed to settle cleanly in food-grade vessels with zero chemical bleaching or artificial fragrance.",
          image: "/images/products/Sarso-Oil.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Leakproof Sealed Elaris Bottle",
          subtitle: "500ml & 1 Litre Pure Sarso Oil",
          caption:
            "Bottled fresh in sealed containers and delivered safely across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "pure-sesame-oil") {
    return {
      eyebrow: "TIL OIL • 6-STAGE COLD-PRESS PROCESS",
      headline: "How Our Cold-Pressed Pure Sesame (Til) Oil Is Extracted",
      summary:
        "Clean white sesame harvest → triple seed sifting → wooden kolhu cold pressing → Vitamin-E rich extraction → natural settling → sealed bottle.",
      scenes: [
        {
          stepNumber: "01",
          title: "Clean White Sesame Seed Harvest",
          subtitle: "Pure Desi Safed Til Crop",
          caption:
            "Selected creamy-white sesame seeds harvested from clean farms for high natural Vitamin E and sesamol.",
          image: "/images/process/sesame-white-only.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Triple-Cleaned Safed Til",
          subtitle: "100% Stone-Free Pure Seeds",
          caption:
            "Thoroughly sifted and cleaned so only pure, plump white sesame seeds enter the cold press.",
          image: "/images/process/sesame-white-only.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Slow Wooden Kolhu Cold-Pressing",
          subtitle: "Zero Solvent Extraction",
          caption:
            "Cold-pressed slowly at low temperature to extract silky golden Til ka Tel without damaging antioxidants.",
          image: "/images/process/chakki-kolhu.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Natural Gravity Clarification",
          subtitle: "Zero Mineral Oil or Fragrance",
          caption:
            "Naturally settled for clean golden clarity — ideal for salads, traditional remedies, and joint/skin massage.",
          image: "/images/products/Sesame-Oil.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Batch Purity Verification",
          subtitle: "100% Single-Origin Til Ka Tel",
          caption:
            "Checked for nutty natural aroma and 100% unrefined purity before bottling.",
          image: "/images/products/Sesame-Oil.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Leakproof Sealed Elaris Bottle",
          subtitle: "500ml & 1 Litre Pure Sesame Oil",
          caption:
            "Packed in leakproof bottles and delivered nationwide across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // Desi Shakkar & Desi Gurr — Complete 6-Stage Sugarcane Journey!
  if (product.categorySlug === "organic-foods") {
    const isGurr = slug.includes("gur");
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

  // ===================== 6. SEEDS (EACH SEED 100% ITS OWN — ZERO CROSSOVER!) =====================
  if (slug === "moringa-powder") {
    return {
      eyebrow: "MORINGA POWDER • 6-STAGE PROCESS",
      headline: "How Our Shade-Dried Moringa (Sohanjna) Powder Is Made",
      summary:
        "Organic Moringa trees → young green leaf picking → clean washing → natural shade-drying → fine stone milling → airtight jar.",
      scenes: [
        {
          stepNumber: "01",
          title: "Organic Moringa (Sohanjna) Groves",
          subtitle: "Chemical-Free Green Trees",
          caption:
            "Tender organic Moringa trees grown naturally without synthetic sprays for maximum chlorophyll and iron.",
          image: "/images/process/seeds-1-moringa.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Hand-Picking Young Green Leaves",
          subtitle: "100% Pure Leaf — Zero Woody Stems",
          caption:
            "Only vibrant young Moringa leaves are hand-picked and washed cleanly to ensure smooth, potent nutrition.",
          image: "/images/process/seeds-1-moringa.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Gentle Natural Shade-Drying",
          subtitle: "Chlorophyll & Vitamins Locked In",
          caption:
            "Dried slowly in clean shaded trays away from harsh sunlight so vibrant green color and antioxidants stay intact.",
          image: "/images/process/seeds-1-moringa.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Fine Cool Stone Milling",
          subtitle: "Silky Easy-Mix Leaf Powder",
          caption:
            "Finely milled at low heat into smooth green superfood powder that mixes effortlessly in water, smoothies, and tea.",
          image: "/images/products/moringa-powder.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Vibrant Color & Purity Check",
          subtitle: "Zero Fillers or Preservatives",
          caption:
            "Inspected for fresh green hue, pure herbal aroma, and zero additives.",
          image: "/images/products/moringa-powder.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Elaris Superfood Pack",
          subtitle: "100g & 250g Pure Leaf Packs",
          caption:
            "Sealed airtight to protect chlorophyll potency until it reaches your home.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "white-sesame-seeds") {
    return {
      eyebrow: "WHITE SESAME (SAFED TIL) • 6-STAGE PROCESS",
      headline: "How Our Triple-Sorted White Sesame Seeds Are Prepared",
      summary:
        "Clean sesame harvest → natural pod drying → gentle hulling → triple stone-free sifting → calcium-rich check → airtight pack.",
      scenes: [
        {
          stepNumber: "01",
          title: "Clean Desi Sesame Harvest",
          subtitle: "Rich Natural Calcium & Iron",
          caption:
            "Pure white sesame crops harvested at full ripeness from clean Pakistani farms.",
          image: "/images/process/sesame-white-only.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Natural Sun Drying & Hulling",
          subtitle: "Creamy Pearl-White Seeds",
          caption:
            "Naturally dried and cleanly hulled to reveal sweet, nutty creamy-white Safed Til.",
          image: "/images/process/sesame-white-only.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Triple Stone-Free Sifting",
          subtitle: "Zero Dust or Grit",
          caption:
            "Passed through three fine sieving stages so every spoonful is spotless for baking, tahini, and winter laddoos.",
          image: "/images/process/sesame-white-only.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Natural Oil & Aroma Check",
          subtitle: "Fresh Harvest Crunch",
          caption:
            "Checked for fresh sweet aroma and healthy natural sesame oil richness.",
          image: "/images/products/White-Sesame-Seeds.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Hygienic Weighing & Quality Seal",
          subtitle: "Zero Bleaching Chemicals",
          caption:
            "100% natural creamy color with zero artificial whitening.",
          image: "/images/products/White-Sesame-Seeds.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Elaris Safed Til Pack",
          subtitle: "250g, 500g & 1kg Packs",
          caption:
            "Sealed fresh and delivered safely across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  if (slug === "pumpkin-seeds") {
    return {
      eyebrow: "PUMPKIN SEEDS • 6-STAGE PROCESS",
      headline: "How Our Raw Green Pumpkin Seeds (Maghaz Kaddu) Are Prepared",
      summary:
        "Fresh ripe pumpkin harvest → seed extraction & washing → gentle hulling → crisp green kernel sorting → zinc & magnesium protection → airtight pack.",
      scenes: [
        {
          stepNumber: "01",
          title: "Fresh Ripe Pumpkin Harvest",
          subtitle: "Nutrient-Dense Kaddu Crop",
          caption:
            "Plump ripe pumpkins harvested fresh to extract rich, mineral-packed seeds.",
          image: "/images/process/pumpkin-seeds-only.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Clean Extraction & Washing",
          subtitle: "Pure Fresh Pumpkin Seeds",
          caption:
            "Seeds are separated cleanly, washed free of pulp, and gently air-dried.",
          image: "/images/process/pumpkin-seeds-only.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Precision Hulling for Green Kernels",
          subtitle: "100% Raw Unroasted Maghaz Kaddu",
          caption:
            "Carefully hulled to reveal vibrant flat emerald-green pumpkin seed kernels with zero shells.",
          image: "/images/products/Pumpkin-Seeds.webp",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Zinc & Magnesium Freshness Check",
          subtitle: "Ideal for Seed Cycling & Snacking",
          caption:
            "Checked for crisp mild crunch, natural green hue, and zero oil rancidity.",
          image: "/images/products/Pumpkin-Seeds.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Triple-Sorted Export Grade",
          subtitle: "Zero Broken Dust or Salt",
          caption:
            "Whole raw kernels sorted cleanly for salads, trail mixes, and daily wellness.",
          image: "/images/products/Pumpkin-Seeds.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Elaris Freshness Pack",
          subtitle: "100g to 1kg Family Packs",
          caption:
            "Sealed airtight to keep every kernel crisp and fresh.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // Chia Seeds (ONLY product that uses seeds-2-chia.jpg!)
  if (product.categorySlug === "seeds") {
    return {
      eyebrow: "CHIA SEEDS • 6-STAGE PROCESS",
      headline: "How Our Triple-Cleaned Premium Chia Seeds Are Prepared",
      summary:
        "Clean chia harvest → natural drying → triple air-sifting → Omega-3 & gel-test verification → export-grade sorting → airtight pack.",
      scenes: [
        {
          stepNumber: "01",
          title: "Clean Organic Chia Harvest",
          subtitle: "High-Fiber Superfood Crop",
          caption:
            "Grown cleanly for maximum soluble fiber, plant protein, and Omega-3 fatty acids.",
          image: "/images/process/seeds-2-chia.jpg",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "02",
          title: "Natural Sun-Curing",
          subtitle: "Nutrient Density Preserved",
          caption:
            "Naturally dried to lock in natural oils and crisp seed integrity.",
          image: "/images/process/seeds-2-chia.jpg",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "03",
          title: "Triple-Cleaned Export Sifting",
          subtitle: "100% Dust-Free & Stone-Free",
          caption:
            "Triple-cleaned through fine air-screens so every spoonful mixes cleanly in water, yogurt, and smoothies.",
          image: "/images/process/seeds-2-chia.jpg",
          motion: "pan-left",
          durationMs: 4000,
        },
        {
          stepNumber: "04",
          title: "Hydration & Smooth Gel Check",
          subtitle: "Weight Loss & Digestion Support",
          caption:
            "Verified to swell smoothly and evenly in water and overnight oats.",
          image: "/images/products/chia-seeds.webp",
          motion: "zoom-in",
          durationMs: 4000,
        },
        {
          stepNumber: "05",
          title: "Zero Fillers or Preservatives",
          subtitle: "100% Pure Raw Chia Beej",
          caption:
            "Batch-inspected for clean glossy black-and-white chia seeds.",
          image: "/images/products/chia-seeds.webp",
          motion: "pan-right",
          durationMs: 4000,
        },
        {
          stepNumber: "06",
          title: "Airtight Elaris Superfood Pack",
          subtitle: "Fresh 250g Export-Grade Pack",
          caption:
            "Sealed airtight and delivered nationwide across Pakistan.",
          image: finalImg,
          motion: "zoom-out",
          durationMs: 4000,
        },
      ],
    };
  }

  // ===================== 7. FAMILY PACKAGES & WELLNESS HAMPERS =====================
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
        title: "Fresh-Crop Dry Fruits & Seeds",
        subtitle: "Almonds, Walnuts, Cashews & Superfoods",
        caption:
          "Crisp fresh-crop almonds, walnut halves, roasted cashews, and triple-cleaned wellness seeds.",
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
