import { Heart, Scale, ShoppingCart, Check } from "lucide-react";
import type { Product } from "../types";
import { discountPercent, formatPrice } from "../data/products";
import { useStore } from "../store";
import { ProductVisual } from "./ProductVisual";
import { Chip, Stars } from "./ui";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { state, navigate, addToCart, toggleFavorite, toggleCompare } = useStore();
  const isFavorite = state.favorites.includes(product.id);
  const isCompared = state.compare.includes(product.id);
  const inCart = state.cart.some((i) => i.productId === product.id);
  const discount = discountPercent(product);

  return (
    <article
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--line-strong)] hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.5)]"
      onClick={() => navigate({ page: "product", productId: product.id })}
    >
      {/* визуал + бейджи */}
      <div className="relative">
        <ProductVisual
          product={product}
          className={compact ? "h-40 w-full" : "h-52 w-full"}
          iconSize={compact ? 52 : 68}
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {discount > 0 && <Chip tone="danger">−{discount}%</Chip>}
          {product.isNew && <Chip tone="brand">Новинка</Chip>}
          {product.isHit && <Chip tone="warn">Хит</Chip>}
        </div>
        {/* быстрые действия — проявляются на hover */}
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100 max-lg:opacity-100">
          <button
            aria-label="В избранное"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(product.id);
            }}
            className={`flex h-9 w-9 items-center justify-center rounded-xl backdrop-blur-md transition-all hover:scale-110 ${
              isFavorite ? "bg-rose-500 text-white" : "bg-black/35 text-white/85 hover:bg-black/55"
            }`}
          >
            <Heart size={16} className={isFavorite ? "fill-current anim-pop" : ""} />
          </button>
          <button
            aria-label="Сравнить"
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product.id);
            }}
            className={`flex h-9 w-9 items-center justify-center rounded-xl backdrop-blur-md transition-all hover:scale-110 ${
              isCompared ? "bg-brand-grad text-white" : "bg-black/35 text-white/85 hover:bg-black/55"
            }`}
          >
            <Scale size={16} />
          </button>
        </div>
      </div>

      {/* информация */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between text-xs text-[var(--muted)]">
          <span className="font-semibold uppercase tracking-wider">{product.brand}</span>
          <span className="flex items-center gap-1.5">
            <Stars rating={product.rating} size={12} />
            <span className="font-medium">{product.rating}</span>
            <span>({product.reviewsCount})</span>
          </span>
        </div>
        <h3 className="font-display text-[15px] font-semibold leading-snug transition-colors group-hover:text-brand">
          {product.name}
        </h3>
        {!compact && (
          <p className="line-clamp-2 text-[13px] leading-relaxed text-[var(--muted)]">{product.short}</p>
        )}

        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-sm text-[var(--muted)] line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <div className="mt-1 text-xs font-medium">
            {product.inStock ? (
              <span className="text-[var(--success)]">
                ● В наличии{product.stockLeft ? ` · осталось ${product.stockLeft} шт.` : ""}
              </span>
            ) : (
              <span className="text-[var(--muted)]">○ Под заказ · 5–7 дней</span>
            )}
          </div>

          <button
            disabled={!product.inStock}
            onClick={(e) => {
              e.stopPropagation();
              if (inCart) navigate({ page: "cart" });
              else addToCart(product.id);
            }}
            className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 ${
              inCart
                ? "border border-[var(--success)] bg-emerald-500/10 text-[var(--success)]"
                : "bg-brand-grad text-white hover:brightness-110 glow-brand"
            }`}
          >
            {inCart ? (
              <>
                <Check size={16} /> В корзине
              </>
            ) : (
              <>
                <ShoppingCart size={16} /> {product.inStock ? "В корзину" : "Нет в наличии"}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
