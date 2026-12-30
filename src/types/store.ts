export interface ProductVariant {
  id: string;
  wcVariationId?: number;
  label: string;
  price: number;
  regularPrice: number;
  inStock: boolean;
  badgeText?: string;
  image?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
  reply?: string;
}

export interface Product {
  id: string;
  wcProductId?: number;
  slug: string;
  title: string;
  urduTitle?: string;
  vendor: string;
  categorySlug: string;
  categoryName: string;
  tags: string[];
  price: number;
  regularPrice: number;
  inStock: boolean;
  isFeatured?: boolean;
  isNew?: boolean;
  badge?: string;
  rating: number;
  reviewCount: number;
  shortDescription: string;
  description: string;
  benefits: string[];
  certifications: string[];
  images: string[];
  youtubeId?: string;
  processVideoUrl?: string;
  variants: ProductVariant[];
  reviews: ProductReview[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount?: number;
  featuredOnHome?: boolean;
}

export interface CartItem {
  productId: string;
  wcProductId?: number;
  variantId: string;
  wcVariationId?: number;
  slug: string;
  title: string;
  variantLabel: string;
  price: number;
  regularPrice: number;
  image: string;
  quantity: number;
  availableVariants?: ProductVariant[];
}

export interface Coupon {
  code: string;
  type: "percent" | "fixed";
  value: number;
  minSpend?: number;
  description: string;
}

export interface OrderCustomer {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode?: string;
  notes?: string;
}

export type PaymentMethodId =
  | "cod"
  | "bank_transfer"
  | "jazzcash"
  | "online_gateway";

export interface CreateOrderInput {
  customer: OrderCustomer;
  items: CartItem[];
  paymentMethod: PaymentMethodId;
  couponCode?: string;
}

export interface CreateOrderResult {
  success: boolean;
  orderNumber: string;
  wcOrderId?: number;
  mode: "woocommerce" | "demo";
  total: number;
  shippingFee: number;
  discount: number;
  paymentMethod: PaymentMethodId;
  paymentRedirectUrl?: string;
  message: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
  content: string[];
}
