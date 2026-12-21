import type { BlogPost, Category, Coupon, Product } from "@/types/store";

export const HERO_BANNER_IMAGE =
  "/images/Elaris_Karak_Sidr_Honey_Banner_NoJars_WebsiteMaintenance_1920x640.jpg.jpeg";
export const HONEY_SQUARE_IMAGE =
  "/images/Elaris_Karak_Sidr_Honey_Square_Unlabelled_1080x1080.jpg.jpeg";
export const HONEY_STORY_IMAGE =
  "/images/Elaris_Karak_Sidr_Honey_Story_Unlabelled_1080x1920.jpg.jpeg";

export const CATEGORIES: Category[] = [
  {
    slug: "honey",
    name: "Pure Honey",
    description:
      "Raw, unfiltered Karak Sidr (Beri), Acacia (Phulai), and Wild Forest honey — retail & wholesale.",
    image: HONEY_SQUARE_IMAGE,
    featuredOnHome: true,
  },
  {
    slug: "desi-ghee",
    name: "Desi Ghee",
    description:
      "Traditional Bilona churned Cow & Buffalo Desi Ghee sourced from grass-fed farms.",
    image: "/images/products/cow-desi-ghee.jpg",
    featuredOnHome: true,
  },
  {
    slug: "brown-sugar",
    name: "Brown Sugar",
    description:
      "Unrefined, chemical-free organic Desi Shakkar & Brown Sugar with natural molasses.",
    image: "/images/products/brown-sugar-shakkar.jpg",
    featuredOnHome: true,
  },
  {
    slug: "gur",
    name: "Organic Gur",
    description:
      "Traditional sugarcane Gur (Jaggery) made without bleaching soda or artificial color.",
    image: "/images/products/organic-gur.jpg",
    featuredOnHome: true,
  },
  {
    slug: "deals",
    name: "Combo Deals",
    description:
      "Family value bundles combining Karak Sidr Honey, Bilona Desi Ghee, Brown Sugar & Gur.",
    image: "/images/products/combo-ghee-honey.jpg",
    featuredOnHome: false,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "prod-karak-sidr-honey",
    slug: "karak-sidr-honey",
    title: "Elaris Karak Sidr Honey (Beri Ka Shahad)",
    urduTitle: "کرک بیری کا خالص شہد",
    vendor: "ELARIS NATURALS",
    categorySlug: "honey",
    categoryName: "Pure Honey",
    tags: ["honey", "best-seller", "retail-wholesale"],
    price: 2650,
    regularPrice: 3000,
    inStock: true,
    isFeatured: true,
    badge: "Signature",
    rating: 4.9,
    reviewCount: 194,
    shortDescription:
      "100% pure, raw & unfiltered Karak Sidr (Beri) honey. Rich caramel aroma with zero sugar syrup.",
    description:
      "Harvested from Karak's wild Beri (Sidr) orchards during the peak autumn bloom. Cold-extracted and never heated, preserving live enzymes, antioxidants, and rich natural flavor. Available for both retail households and wholesale buyers.",
    benefits: [
      "100% pure Karak Sidr monofloral nectar — zero adulteration",
      "Boosts immunity, digestion, and natural daily energy",
      "Thick texture with rich, soothing aroma",
      "Available in retail jars and bulk wholesale packs",
    ],
    certifications: [
      "Moisture & HMF Purity Verified",
      "Zero Sugar Feeding / No Heat Processing",
      "Food-Grade Leakproof Jar Packing",
    ],
    images: [HONEY_SQUARE_IMAGE, HONEY_STORY_IMAGE],
    variants: [
      { id: "sidr-500g", label: "500g Jar", price: 2650, regularPrice: 3000, inStock: true },
      { id: "sidr-1kg", label: "1 Kg Jar", price: 5100, regularPrice: 5900, inStock: true, badgeText: "Popular" },
      { id: "sidr-2kg", label: "2 Kg Family Pack", price: 9900, regularPrice: 11600, inStock: true },
    ],
    reviews: [
      {
        id: "rev-h1",
        author: "Dr. Ayesha S.",
        rating: 5,
        title: "Genuine Karak Beri honey",
        comment:
          "Thick consistency and authentic Karak Sidr aroma. Packing was spotless.",
        date: "2026-12-09",
        verified: true,
        reply: "Thank you for trusting Elaris Naturals!",
      },
      {
        id: "rev-h2",
        author: "Bilal Ahmed",
        rating: 5,
        title: "Ordered 2 Kg for family",
        comment: "Pure taste and quick delivery within 3 days.",
        date: "2026-12-03",
        verified: true,
      },
    ],
  },
  {
    id: "prod-acacia-honey",
    slug: "pure-acacia-honey",
    title: "100% Pure Acacia Honey (Phulai)",
    urduTitle: "کیکر / پھلائی کا شہد",
    vendor: "ELARIS NATURALS",
    categorySlug: "honey",
    categoryName: "Pure Honey",
    tags: ["honey"],
    price: 1350,
    regularPrice: 1650,
    inStock: true,
    badge: "Save 18%",
    rating: 4.8,
    reviewCount: 118,
    shortDescription:
      "Light golden Phulai/Acacia honey that stays liquid naturally with mild floral sweetness.",
    description:
      "Sourced from wild Phulai forests of Punjab & KPK. Light, gentle on digestion, and naturally slow to crystallize — ideal for kids, warm water, and daily tea.",
    benefits: [
      "Mild floral taste loved by children and families",
      "Raw and unfiltered with zero artificial sweeteners",
    ],
    certifications: ["100% Raw Unprocessed Honey"],
    images: ["/images/products/acacia-honey.jpg", HONEY_SQUARE_IMAGE],
    variants: [
      { id: "aca-500g", label: "500g Jar", price: 1350, regularPrice: 1650, inStock: true },
      { id: "aca-1kg", label: "1 Kg Jar", price: 2550, regularPrice: 3200, inStock: true },
    ],
    reviews: [],
  },
  {
    id: "prod-wild-honey",
    slug: "wild-forest-honey",
    title: "Wild Forest Small Bee Honey (Choti Makhi)",
    urduTitle: "جنگلی شہد چھوٹی مکھی",
    vendor: "ELARIS NATURALS",
    categorySlug: "honey",
    categoryName: "Pure Honey",
    tags: ["honey", "best-seller"],
    price: 1950,
    regularPrice: 2300,
    inStock: true,
    isFeatured: true,
    badge: "Wild Harvest",
    rating: 4.9,
    reviewCount: 145,
    shortDescription:
      "Rare wild Choti Makhi forest honey collected from natural hives in foothill regions.",
    description:
      "Potent multifloral forest honey packed with wildflower nectar. Traditionally preferred for winter immunity, throat comfort, and wellness.",
    benefits: [
      "Natural antibacterial & soothing winter remedy",
      "100% wild-foraged multifloral nectar",
    ],
    certifications: ["Wild Harvest Purity Verified"],
    images: ["/images/products/wild-honey.jpg", HONEY_SQUARE_IMAGE],
    variants: [
      { id: "wild-500g", label: "500g Jar", price: 1950, regularPrice: 2300, inStock: true },
      { id: "wild-1kg", label: "1 Kg Jar", price: 3750, regularPrice: 4400, inStock: true },
    ],
    reviews: [],
  },
  {
    id: "prod-cow-ghee",
    slug: "desi-cow-ghee",
    title: "100% Pure Cow Desi Ghee (Bilona)",
    urduTitle: "خالص گائے کا دیسی گھی",
    vendor: "ELARIS NATURALS",
    categorySlug: "desi-ghee",
    categoryName: "Desi Ghee",
    tags: ["desi-ghee", "best-seller"],
    price: 1750,
    regularPrice: 2250,
    inStock: true,
    isFeatured: true,
    badge: "Save 22%",
    rating: 4.9,
    reviewCount: 273,
    shortDescription:
      "Traditional Bilona curd-churned Desi Ghee from grass-fed cow milk with danedar aroma.",
    description:
      "Crafted from fresh morning cow milk fermented overnight into curd, hand-churned into makhan, and slow-simmered on low flame. Zero creaming machines, hormones, or vegetable oil mixing.",
    benefits: [
      "Rich in natural Vitamins A, D, E & K2",
      "Supports digestion, bone strength, and immunity",
      "Authentic golden danedar texture and nutty aroma",
    ],
    certifications: [
      "100% Lab Tested for Purity",
      "Leakproof Glass Jar Packaging",
    ],
    images: ["/images/products/cow-desi-ghee.jpg", "/images/products/combo-ghee-honey.jpg"],
    variants: [
      { id: "cow-500g", label: "500g Jar", price: 1750, regularPrice: 2250, inStock: true },
      { id: "cow-1kg", label: "1 Kg Jar", price: 3400, regularPrice: 4400, inStock: true, badgeText: "Popular" },
      { id: "cow-2kg", label: "2 Kg (Rs. 150 Off)", price: 6650, regularPrice: 8800, inStock: true },
      { id: "cow-3kg", label: "3 Kg Family Pack", price: 9850, regularPrice: 13200, inStock: true },
    ],
    reviews: [
      {
        id: "rev-g1",
        author: "Rohi K.",
        rating: 5,
        title: "Desi ghee was superb",
        comment: "Authentic danedar texture and pure homemade fragrance.",
        date: "2026-12-10",
        verified: true,
        reply: "Thank you for your kind review!",
      },
      {
        id: "rev-g2",
        author: "Muhammad Rizwan",
        rating: 5,
        title: "Great taste & packing",
        comment: "Delivered safely to Islamabad in 2 days.",
        date: "2026-12-07",
        verified: true,
      },
    ],
  },
  {
    id: "prod-buffalo-ghee",
    slug: "pure-buffalo-ghee",
    title: "100% Pure Buffalo Desi Ghee",
    urduTitle: "خالص بھینس کا دیسی گھی",
    vendor: "ELARIS NATURALS",
    categorySlug: "desi-ghee",
    categoryName: "Desi Ghee",
    tags: ["desi-ghee"],
    price: 1750,
    regularPrice: 2250,
    inStock: true,
    isFeatured: true,
    badge: "Save 22%",
    rating: 4.8,
    reviewCount: 142,
    shortDescription:
      "Rich, creamy traditional Buffalo Desi Ghee ideal for parathas, desserts, and daily cooking.",
    description:
      "Prepared from pure farm-fresh buffalo milk via traditional makhan churning. Creamy white-ivory tone with rich granular aroma.",
    benefits: [
      "Natural energy source for winter dishes and halwa",
      "Zero synthetic preservatives or blending",
    ],
    certifications: ["Batch Purity Tested", "Zero Additives"],
    images: ["/images/products/buffalo-desi-ghee.jpg"],
    variants: [
      { id: "buf-500g", label: "500g Jar", price: 1750, regularPrice: 2250, inStock: true },
      { id: "buf-1kg", label: "1 Kg Jar", price: 3400, regularPrice: 4400, inStock: true },
      { id: "buf-2kg", label: "2 Kg Family Pack", price: 6650, regularPrice: 8800, inStock: true },
    ],
    reviews: [],
  },
  {
    id: "prod-brown-sugar",
    slug: "organic-brown-sugar-shakkar",
    title: "Organic Desi Brown Sugar (Shakkar)",
    urduTitle: "خالص دیسی شکر / براؤن شوگر",
    vendor: "ELARIS NATURALS",
    categorySlug: "brown-sugar",
    categoryName: "Brown Sugar",
    tags: ["brown-sugar", "best-seller"],
    price: 450,
    regularPrice: 580,
    inStock: true,
    isFeatured: true,
    badge: "Chemical Free",
    rating: 4.9,
    reviewCount: 96,
    shortDescription:
      "Unrefined sugarcane Desi Shakkar rich in natural molasses, iron, and minerals — zero bleach.",
    description:
      "Crafted in rural kolhu setups using fresh winter sugarcane juice evaporated gently in open pans without sulfur, rongalite (rang-kaat), or artificial colors. Retains natural caramel aroma and nutrients.",
    benefits: [
      "100% unrefined — zero white sugar bleaching chemicals",
      "Rich in natural iron, magnesium, and potassium",
      "Delicious in chai, kahwa, halwa, and daily sweetening",
    ],
    certifications: [
      "Zero Rang-Kaat / Zero Sulfur",
      "Moisture-Sealed Kraft Zip Pouch",
    ],
    images: ["/images/products/brown-sugar-shakkar.jpg", "/images/products/fine-brown-sugar.jpg"],
    variants: [
      { id: "bs-1kg", label: "1 Kg Pouch", price: 450, regularPrice: 580, inStock: true },
      { id: "bs-2kg", label: "2 Kg Pack", price: 860, regularPrice: 1120, inStock: true, badgeText: "Save More" },
      { id: "bs-5kg", label: "5 Kg Family Bulk", price: 2050, regularPrice: 2700, inStock: true },
    ],
    reviews: [
      {
        id: "rev-bs1",
        author: "Sadia Tariq",
        rating: 5,
        title: "Clean & aromatic shakkar",
        comment: "No grit or sand at the bottom of the cup. Taste in chai is amazing!",
        date: "2026-12-06",
        verified: true,
      },
    ],
  },
  {
    id: "prod-soft-brown-sugar",
    slug: "fine-cane-brown-sugar",
    title: "Fine Natural Cane Brown Sugar",
    urduTitle: "قدرتی براؤن شوگر",
    vendor: "ELARIS NATURALS",
    categorySlug: "brown-sugar",
    categoryName: "Brown Sugar",
    tags: ["brown-sugar"],
    price: 490,
    regularPrice: 620,
    inStock: true,
    badge: "Fresh Crop",
    rating: 4.8,
    reviewCount: 54,
    shortDescription:
      "Soft, fine-textured cane brown sugar ideal for tea, coffee, baking, and desserts.",
    description:
      "Naturally moist and fine-milled unrefined cane sugar with balanced molasses depth. Dissolves fast in hot and cold beverages.",
    benefits: [
      "Dissolves smoothly in coffee, tea, and baking batters",
      "Clean, triple-sieved hygienic packaging",
    ],
    certifications: ["Triple-Sieved Hygienic Pack"],
    images: ["/images/products/fine-brown-sugar.jpg", "/images/products/brown-sugar-shakkar.jpg"],
    variants: [
      { id: "fbs-1kg", label: "1 Kg Pack", price: 490, regularPrice: 620, inStock: true },
      { id: "fbs-3kg", label: "3 Kg Family Pack", price: 1390, regularPrice: 1800, inStock: true },
    ],
    reviews: [],
  },
  {
    id: "prod-organic-gur",
    slug: "organic-desi-gur",
    title: "100% Pure Organic Desi Gur (Jaggery)",
    urduTitle: "خالص دیسی گڑ",
    vendor: "ELARIS NATURALS",
    categorySlug: "gur",
    categoryName: "Organic Gur",
    tags: ["gur", "best-seller"],
    price: 420,
    regularPrice: 550,
    inStock: true,
    isFeatured: true,
    badge: "Chemical Free",
    rating: 4.9,
    reviewCount: 134,
    shortDescription:
      "Traditional dark-golden sugarcane Gur clarified naturally with bhindi (okra) extract — zero chemicals.",
    description:
      "Made from fresh winter sugarcane juice using natural plant clarifiers instead of harsh washing soda or hydrosulfite. Aids digestion after meals and warms the body naturally in winter.",
    benefits: [
      "Clarified with natural okra extract — zero chemical whiteners",
      "Supports digestion after meals and provides natural iron",
      "Authentic earthy sugarcane sweetness",
    ],
    certifications: ["Zero Hydro / Zero Artificial Color", "Food-Grade Vacuum Pack"],
    images: ["/images/products/organic-gur.jpg", "/images/products/masala-gur.jpg"],
    variants: [
      { id: "gur-1kg", label: "1 Kg Pack", price: 420, regularPrice: 550, inStock: true },
      { id: "gur-2kg", label: "2 Kg Pack", price: 800, regularPrice: 1050, inStock: true },
      { id: "gur-5kg", label: "5 Kg Bulk Pack", price: 1900, regularPrice: 2500, inStock: true, badgeText: "Best Value" },
    ],
    reviews: [
      {
        id: "rev-gu1",
        author: "Usman Ghani",
        rating: 5,
        title: "Real village style Gur",
        comment: "Natural dark color, soft bite, and not overly salty or chemical-tasting like market gur.",
        date: "2026-12-11",
        verified: true,
      },
    ],
  },
  {
    id: "prod-masala-gur",
    slug: "dry-fruit-saunf-gur",
    title: "Special Saunf & Dry-Fruit Gur (Til & Badam)",
    urduTitle: "سونف اور میوہ دار دیسی گڑ",
    vendor: "ELARIS NATURALS",
    categorySlug: "gur",
    categoryName: "Organic Gur",
    tags: ["gur"],
    price: 680,
    regularPrice: 850,
    inStock: true,
    badge: "Winter Special",
    rating: 4.9,
    reviewCount: 78,
    shortDescription:
      "Artisanal bite-sized Desi Gur infused with roasted fennel (saunf), sesame, peanuts & almonds.",
    description:
      "A traditional winter delicacy combining pure chemical-free sugarcane Gur with roasted white sesame seeds, fennel, crushed peanuts, and almonds.",
    benefits: [
      "Ready-to-eat healthy post-meal digestive sweet",
      "Packed with roasted sesame, fennel & almonds",
    ],
    certifications: ["Small-Batch Artisanal Preparation"],
    images: ["/images/products/masala-gur.jpg", "/images/products/organic-gur.jpg"],
    variants: [
      { id: "mgur-500g", label: "500g Box", price: 680, regularPrice: 850, inStock: true },
      { id: "mgur-1kg", label: "1 Kg Box", price: 1290, regularPrice: 1650, inStock: true },
    ],
    reviews: [],
  },
  {
    id: "prod-ghee-honey-combo",
    slug: "elaris-ghee-sidr-honey-combo",
    title: "Family Wellness Combo: 1Kg Cow Desi Ghee + 500g Karak Sidr Honey",
    urduTitle: "گھی اور بیری شہد فیملی بنڈل",
    vendor: "ELARIS NATURALS",
    categorySlug: "deals",
    categoryName: "Combo Deals",
    tags: ["deals", "desi-ghee", "honey"],
    price: 5650,
    regularPrice: 6650,
    inStock: true,
    isFeatured: true,
    badge: "Save Rs. 1,000",
    rating: 4.9,
    reviewCount: 61,
    shortDescription:
      "Save Rs. 1,000 on our top two bestsellers: 1 Kg Bilona Cow Desi Ghee + 500g Karak Sidr Honey.",
    description:
      "Everything your kitchen needs for daily vitality: 1 Kg jar of pure Bilona Cow Desi Ghee paired with 500g raw Karak Sidr (Beri) Honey.",
    benefits: [
      "Instant Rs. 1,000 bundle savings",
      "Includes free Shakkar/Gur tasting sample pouch",
    ],
    certifications: ["100% Purity Guaranteed"],
    images: ["/images/products/combo-ghee-honey.jpg", HONEY_SQUARE_IMAGE, "/images/products/cow-desi-ghee.jpg"],
    variants: [
      {
        id: "combo-gh",
        label: "1 Kg Cow Ghee + 500g Sidr Honey",
        price: 5650,
        regularPrice: 6650,
        inStock: true,
      },
    ],
    reviews: [],
  },
  {
    id: "prod-sweetener-combo",
    slug: "natural-sweetener-combo-shakkar-gur",
    title: "Desi Sweetener Combo: 2Kg Brown Sugar + 2Kg Organic Gur",
    urduTitle: "دیسی شکر اور گڑ بنڈل",
    vendor: "ELARIS NATURALS",
    categorySlug: "deals",
    categoryName: "Combo Deals",
    tags: ["deals", "brown-sugar", "gur"],
    price: 1550,
    regularPrice: 1950,
    inStock: true,
    badge: "Save Rs. 400",
    rating: 4.8,
    reviewCount: 44,
    shortDescription:
      "Replace refined white sugar at home with 2 Kg Desi Shakkar + 2 Kg Chemical-Free Gur.",
    description:
      "A complete 4 Kg unrefined sweetener pack for tea, desserts, and everyday kitchen use without bleached white sugar.",
    benefits: [
      "4 Kg total unrefined natural sweeteners",
      "Chemical-free, sulfur-free sugarcane harvest",
    ],
    certifications: ["Triple-Cleaned & Sealed"],
    images: ["/images/products/brown-sugar-shakkar.jpg", "/images/products/organic-gur.jpg"],
    variants: [
      {
        id: "combo-sg",
        label: "2 Kg Shakkar + 2 Kg Organic Gur",
        price: 1550,
        regularPrice: 1950,
        inStock: true,
      },
    ],
    reviews: [],
  },
];

export const COUPONS: Coupon[] = [
  {
    code: "ELARIS10",
    type: "percent",
    value: 10,
    minSpend: 1500,
    description: "10% off on orders above Rs. 1,500",
  },
  {
    code: "SAVE500",
    type: "fixed",
    value: 500,
    minSpend: 5000,
    description: "Rs. 500 flat discount above Rs. 5,000",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-identify-pure-bilona-desi-ghee",
    title: "How to Identify 100% Pure Bilona Desi Ghee at Home",
    excerpt:
      "Learn 3 simple checks to tell real curd-churned Bilona Desi Ghee apart from adulterated ghee.",
    date: "December 2026",
    author: "Elaris Naturals Team",
    readTime: "4 min read",
    category: "Pure Ghee",
    content: [
      "Authentic Desi Ghee starts with whole milk fermented into yogurt overnight, hand-churned to collect makhan, and slow-heated over low flame.",
      "1. Palm Test: Place a drop on your palm — pure ghee melts quickly at body temperature.",
      "2. Cooling Test: Melt gently and chill for 2 hours. Pure ghee solidifies uniformly into one rich danedar layer without separating into liquid oil.",
      "3. Aroma: Real Bilona ghee gives a warm nutty fragrance instead of a flat or chemical smell.",
    ],
  },
  {
    slug: "karak-sidr-honey-vs-acacia-honey",
    title: "Karak Sidr (Beri) Honey vs Acacia Honey: Which Fits Your Routine?",
    excerpt:
      "Understand the taste, texture, and wellness benefits of raw Karak Beri honey and light Phulai honey.",
    date: "November 2026",
    author: "Elaris Naturals Team",
    readTime: "3 min read",
    category: "Pure Honey",
    content: [
      "Karak Sidr (Beri) honey is harvested during a brief autumn bloom and loved for its thick richness, deep caramel flavor, and strong antibacterial profile.",
      "Acacia (Phulai) honey is lighter, floral, and naturally slow to crystallize — making it an everyday favorite for children, tea, and morning warm water.",
    ],
  },
  {
    slug: "why-switch-from-white-sugar-to-organic-gur-and-shakkar",
    title: "Why Switching to Chemical-Free Gur & Brown Sugar Matters",
    excerpt:
      "How unrefined sugarcane Gur and Desi Shakkar preserve natural minerals without sulfur bleaching.",
    date: "November 2026",
    author: "Elaris Naturals Team",
    readTime: "3 min read",
    category: "Natural Sweeteners",
    content: [
      "Refined white sugar strips away natural molasses and trace minerals during heavy chemical bleaching. By contrast, unrefined Desi Shakkar and chemical-free Gur retain natural iron, magnesium, and potassium.",
      "Always look for Gur clarified naturally with okra (bhindi) extract rather than harsh whitening soda — natural gur has a warm golden-brown tone rather than an artificial pale yellow look.",
    ],
  },
];
