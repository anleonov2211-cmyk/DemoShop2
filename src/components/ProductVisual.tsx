import {
  Cable,
  Gamepad2,
  Headphones,
  House,
  Laptop,
  Smartphone,
  Tablet,
  Watch,
  type LucideIcon,
} from "lucide-react";
import type { Category, Product } from "../types";

const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  smartphones: Smartphone,
  laptops: Laptop,
  tablets: Tablet,
  audio: Headphones,
  watches: Watch,
  gaming: Gamepad2,
  accessories: Cable,
  smarthome: House,
};

/**
 * Генеративная визуальная карточка товара: детерминированный градиент
 * по hue-паре товара + крупная иконка категории. Вид 0/1/2 — «ракурсы»
 * для галереи на странице товара.
 */
export function ProductVisual({
  product,
  view = 0,
  className = "",
  iconSize = 72,
}: {
  product: Product;
  view?: number;
  className?: string;
  iconSize?: number;
}) {
  const Icon = CATEGORY_ICONS[product.category];
  const [h1, h2] = product.hues;
  const angle = 120 + view * 45;
  const rotation = view === 1 ? -12 : view === 2 ? 10 : 0;
  const scale = view === 2 ? 1.35 : 1;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(${angle}deg, hsl(${h1} 65% 14%) 0%, hsl(${h2} 60% 9%) 100%)`,
      }}
    >
      {/* мягкое цветное свечение */}
      <div
        className="absolute -top-1/4 left-1/2 h-3/4 w-3/4 -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: `hsl(${h1} 80% 55%)` }}
      />
      <div
        className="absolute -bottom-1/3 right-0 h-2/3 w-2/3 rounded-full opacity-25 blur-3xl"
        style={{ background: `hsl(${h2} 85% 60%)` }}
      />
      {/* тонкая сетка для технологичности */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <Icon
        size={iconSize}
        strokeWidth={1.1}
        className="relative text-white/85 drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform duration-500"
        style={{ transform: `rotate(${rotation}deg) scale(${scale})` }}
      />
      <span className="absolute bottom-3 left-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
        {product.brand}
      </span>
    </div>
  );
}
