export type Category =
  | "smartphones"
  | "laptops"
  | "tablets"
  | "audio"
  | "watches"
  | "gaming"
  | "accessories"
  | "smarthome";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  oldPrice?: number;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stockLeft?: number;
  isNew?: boolean;
  isHit?: boolean;
  short: string;
  description: string;
  specs: Record<string, string>;
  variants?: { label: string; options: string[] };
  colors?: { name: string; hex: string }[];
  /** пара hue-значений для генеративной визуальной карточки товара */
  hues: [number, number];
  popularity: number;
  whyChoose: string[];
}

export interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface CartItem {
  productId: string;
  qty: number;
  variant?: string;
  color?: string;
}

export type OrderStatus = "new" | "processing" | "shipped" | "delivered" | "cancelled";

export interface Order {
  id: string;
  date: string;
  customer: string;
  items: { name: string; qty: number }[];
  total: number;
  status: OrderStatus;
}

export type AccentKey = "cyan" | "violet" | "blue" | "emerald" | "amber";

export interface BrandSettings {
  name: string;
  tagline: string;
  accent: AccentKey;
  theme: "dark" | "light";
  phone: string;
  email: string;
  city: string;
  deliveryNote: string;
  showTopBanner: boolean;
}

export type Page =
  | "home"
  | "catalog"
  | "product"
  | "cart"
  | "checkout"
  | "success"
  | "favorites"
  | "compare"
  | "profile"
  | "admin";

export interface Route {
  page: Page;
  productId?: string;
  category?: Category;
  orderId?: string;
}

export interface Toast {
  id: number;
  title: string;
  subtitle?: string;
  kind: "cart" | "heart" | "compare" | "ok" | "info";
}
