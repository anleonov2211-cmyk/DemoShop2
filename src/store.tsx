import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";
import type {
  AccentKey,
  BrandSettings,
  CartItem,
  Order,
  Route,
  Toast,
} from "./types";
import { productById } from "./data/products";
import { PROMO_CODES } from "./data/mock";

/* ── Акцентные палитры для white-label кастомизации ───────────── */
export const ACCENTS: Record<AccentKey, { name: string; from: string; to: string }> = {
  cyan: { name: "Electric Cyan", from: "#22d3ee", to: "#6366f1" },
  violet: { name: "Violet Night", from: "#a78bfa", to: "#ec4899" },
  blue: { name: "Deep Blue", from: "#60a5fa", to: "#818cf8" },
  emerald: { name: "Emerald Tech", from: "#34d399", to: "#22d3ee" },
  amber: { name: "Sunset Store", from: "#fbbf24", to: "#f87171" },
};

const DEFAULT_BRAND: BrandSettings = {
  name: "TECHRA",
  tagline: "Электроника нового поколения",
  accent: "cyan",
  theme: "dark",
  phone: "8 800 555-01-24",
  email: "hello@techra.store",
  city: "Москва, ул. Тверская, 12",
  deliveryNote: "Доставка по городу — сегодня, по России — от 2 дней",
  showTopBanner: true,
};

interface State {
  route: Route;
  cart: CartItem[];
  favorites: string[];
  compare: string[];
  promo: string | null;
  orders: Order[];
  lastOrderId: string | null;
  brand: BrandSettings;
  toasts: Toast[];
  search: string;
}

type Action =
  | { type: "navigate"; route: Route }
  | { type: "addToCart"; item: CartItem }
  | { type: "setQty"; productId: string; qty: number }
  | { type: "removeFromCart"; productId: string }
  | { type: "toggleFavorite"; productId: string }
  | { type: "toggleCompare"; productId: string }
  | { type: "applyPromo"; code: string | null }
  | { type: "placeOrder"; order: Order }
  | { type: "setBrand"; brand: Partial<BrandSettings> }
  | { type: "toast"; toast: Omit<Toast, "id"> }
  | { type: "dismissToast"; id: number }
  | { type: "setSearch"; value: string };

let toastSeq = 1;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "navigate":
      return { ...state, route: action.route };
    case "addToCart": {
      const existing = state.cart.find((i) => i.productId === action.item.productId);
      const cart = existing
        ? state.cart.map((i) =>
            i.productId === action.item.productId
              ? { ...i, qty: i.qty + action.item.qty }
              : i,
          )
        : [...state.cart, action.item];
      return { ...state, cart };
    }
    case "setQty":
      return {
        ...state,
        cart: state.cart.map((i) =>
          i.productId === action.productId ? { ...i, qty: Math.max(1, action.qty) } : i,
        ),
      };
    case "removeFromCart":
      return { ...state, cart: state.cart.filter((i) => i.productId !== action.productId) };
    case "toggleFavorite": {
      const has = state.favorites.includes(action.productId);
      return {
        ...state,
        favorites: has
          ? state.favorites.filter((id) => id !== action.productId)
          : [...state.favorites, action.productId],
      };
    }
    case "toggleCompare": {
      const has = state.compare.includes(action.productId);
      if (!has && state.compare.length >= 4) return state; // максимум 4 товара
      return {
        ...state,
        compare: has
          ? state.compare.filter((id) => id !== action.productId)
          : [...state.compare, action.productId],
      };
    }
    case "applyPromo":
      return { ...state, promo: action.code };
    case "placeOrder":
      return {
        ...state,
        orders: [action.order, ...state.orders],
        lastOrderId: action.order.id,
        cart: [],
        promo: null,
        route: { page: "success" },
      };
    case "setBrand":
      return { ...state, brand: { ...state.brand, ...action.brand } };
    case "toast":
      return { ...state, toasts: [...state.toasts.slice(-2), { ...action.toast, id: toastSeq++ }] };
    case "dismissToast":
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.id) };
    case "setSearch":
      return { ...state, search: action.value };
  }
}

const STORAGE_KEY = "techra-demo-state-v1";

function initState(): State {
  const base: State = {
    route: { page: "home" },
    cart: [],
    favorites: [],
    compare: [],
    promo: null,
    orders: [],
    lastOrderId: null,
    brand: DEFAULT_BRAND,
    toasts: [],
    search: "",
  };
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...base,
        cart: parsed.cart ?? [],
        favorites: parsed.favorites ?? [],
        compare: parsed.compare ?? [],
        orders: parsed.orders ?? [],
        brand: { ...DEFAULT_BRAND, ...parsed.brand },
      };
    }
  } catch {
    /* повреждённое состояние — начинаем с чистого */
  }
  return base;
}

interface StoreApi {
  state: State;
  navigate: (route: Route) => void;
  addToCart: (productId: string, opts?: { qty?: number; variant?: string; color?: string; silent?: boolean }) => void;
  setQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  applyPromo: (code: string) => boolean;
  clearPromo: () => void;
  placeOrder: (order: Order) => void;
  setBrand: (brand: Partial<BrandSettings>) => void;
  toast: (toast: Omit<Toast, "id">) => void;
  dismissToast: (id: number) => void;
  setSearch: (value: string) => void;
  cartCount: number;
  cartSubtotal: number;
  promoDiscount: number;
  cartTotal: number;
}

const StoreContext = createContext<StoreApi | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, initState);

  /* персистентность корзины, избранного, сравнения и бренда */
  useEffect(() => {
    const { cart, favorites, compare, orders, brand } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, favorites, compare, orders, brand }));
  }, [state.cart, state.favorites, state.compare, state.orders, state.brand]);

  /* применение white-label темы и акцента */
  useEffect(() => {
    const root = document.documentElement;
    const accent = ACCENTS[state.brand.accent];
    root.style.setProperty("--brand", accent.from);
    root.style.setProperty("--brand-2", accent.to);
    root.classList.toggle("dark", state.brand.theme === "dark");
    root.classList.toggle("light", state.brand.theme === "light");
    document.title = `${state.brand.name} — ${state.brand.tagline}`;
  }, [state.brand]);

  /* автозакрытие тостов */
  useEffect(() => {
    if (!state.toasts.length) return;
    const last = state.toasts[state.toasts.length - 1];
    const timer = setTimeout(() => dispatch({ type: "dismissToast", id: last.id }), 3200);
    return () => clearTimeout(timer);
  }, [state.toasts]);

  /* скролл к началу при смене страницы */
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [state.route.page, state.route.productId]);

  const cartSubtotal = state.cart.reduce((sum, item) => {
    const product = productById(item.productId);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  const promoDiscount = state.promo
    ? Math.round((cartSubtotal * (PROMO_CODES[state.promo] ?? 0)) / 100)
    : 0;

  const api: StoreApi = {
    state,
    navigate: (route) => dispatch({ type: "navigate", route }),
    addToCart: (productId, opts) => {
      dispatch({
        type: "addToCart",
        item: { productId, qty: opts?.qty ?? 1, variant: opts?.variant, color: opts?.color },
      });
      if (!opts?.silent) {
        const product = productById(productId);
        dispatch({
          type: "toast",
          toast: { kind: "cart", title: "Добавлено в корзину", subtitle: product?.name },
        });
      }
    },
    setQty: (productId, qty) => dispatch({ type: "setQty", productId, qty }),
    removeFromCart: (productId) => dispatch({ type: "removeFromCart", productId }),
    toggleFavorite: (productId) => {
      const adding = !state.favorites.includes(productId);
      dispatch({ type: "toggleFavorite", productId });
      if (adding) {
        dispatch({
          type: "toast",
          toast: { kind: "heart", title: "Добавлено в избранное", subtitle: productById(productId)?.name },
        });
      }
    },
    toggleCompare: (productId) => {
      const adding = !state.compare.includes(productId);
      if (adding && state.compare.length >= 4) {
        dispatch({
          type: "toast",
          toast: { kind: "info", title: "Максимум 4 товара", subtitle: "Уберите что-нибудь из сравнения" },
        });
        return;
      }
      dispatch({ type: "toggleCompare", productId });
      if (adding) {
        dispatch({
          type: "toast",
          toast: { kind: "compare", title: "Добавлено к сравнению", subtitle: productById(productId)?.name },
        });
      }
    },
    applyPromo: (code) => {
      const normalized = code.trim().toUpperCase();
      if (PROMO_CODES[normalized]) {
        dispatch({ type: "applyPromo", code: normalized });
        dispatch({
          type: "toast",
          toast: { kind: "ok", title: `Промокод применён: −${PROMO_CODES[normalized]}%` },
        });
        return true;
      }
      return false;
    },
    clearPromo: () => dispatch({ type: "applyPromo", code: null }),
    placeOrder: (order) => dispatch({ type: "placeOrder", order }),
    setBrand: (brand) => dispatch({ type: "setBrand", brand }),
    toast: (toast) => dispatch({ type: "toast", toast }),
    dismissToast: (id) => dispatch({ type: "dismissToast", id }),
    setSearch: (value) => dispatch({ type: "setSearch", value }),
    cartCount: state.cart.reduce((sum, i) => sum + i.qty, 0),
    cartSubtotal,
    promoDiscount,
    cartTotal: cartSubtotal - promoDiscount,
  };

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreApi {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
