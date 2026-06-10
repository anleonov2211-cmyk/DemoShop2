import { ArrowRight, Minus, Plus, ShoppingCart, Tag, Trash2, X } from "lucide-react";
import { useState } from "react";
import { formatPrice, productById } from "../data/products";
import { PROMO_CODES } from "../data/mock";
import { useStore } from "../store";
import { ProductVisual } from "../components/ProductVisual";
import { BrandButton, EmptyState } from "../components/ui";

export function Cart() {
  const {
    state, navigate, setQty, removeFromCart, applyPromo, clearPromo,
    cartCount, cartSubtotal, promoDiscount, cartTotal,
  } = useStore();
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState(false);

  const items = state.cart
    .map((item) => ({ item, product: productById(item.productId)! }))
    .filter((x) => x.product);

  const productDiscount = items.reduce(
    (sum, { item, product }) => sum + (product.oldPrice ? (product.oldPrice - product.price) * item.qty : 0),
    0,
  );

  if (!items.length) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="font-display mb-8 text-3xl font-bold tracking-tight">Корзина</h1>
        <EmptyState
          icon={<ShoppingCart size={32} />}
          title="В корзине пока пусто"
          subtitle="Загляните в каталог — там флагманы по акциям, новинки 2026 года и аксессуары, которые разбирают за день."
          action={<BrandButton onClick={() => navigate({ page: "catalog" })}>Перейти в каталог <ArrowRight size={15} /></BrandButton>}
        />
      </div>
    );
  }

  const summary = (
    <>
      <div className="space-y-2.5 text-sm">
        <div className="flex justify-between text-[var(--muted)]">
          <span>Товары ({cartCount})</span>
          <span className="font-semibold text-[var(--text)]">{formatPrice(cartSubtotal)}</span>
        </div>
        {productDiscount > 0 && (
          <div className="flex justify-between text-[var(--muted)]">
            <span>Скидка на товары</span>
            <span className="font-semibold text-[var(--success)]">−{formatPrice(productDiscount)}</span>
          </div>
        )}
        {state.promo && (
          <div className="flex justify-between text-[var(--muted)]">
            <span className="flex items-center gap-1.5">
              Промокод {state.promo}
              <button aria-label="Убрать промокод" onClick={clearPromo} className="text-[var(--muted)] hover:text-rose-400"><X size={13} /></button>
            </span>
            <span className="font-semibold text-[var(--success)]">−{formatPrice(promoDiscount)}</span>
          </div>
        )}
        <div className="flex justify-between text-[var(--muted)]">
          <span>Доставка</span>
          <span className="font-semibold text-[var(--success)]">Бесплатно</span>
        </div>
      </div>
      <div className="my-4 border-t border-dashed border-[var(--line-strong)]" />
      <div className="flex items-end justify-between">
        <span className="font-semibold">Итого</span>
        <span className="font-display text-2xl font-bold">{formatPrice(cartTotal)}</span>
      </div>
      <BrandButton className="mt-5 w-full" onClick={() => navigate({ page: "checkout" })}>
        Оформить заказ <ArrowRight size={16} />
      </BrandButton>
      <p className="mt-3 text-center text-xs text-[var(--muted)]">
        Или частями: {formatPrice(Math.round(cartTotal / 4))} × 4 платежа
      </p>
    </>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold tracking-tight">
        Корзина <span className="text-lg font-semibold text-[var(--muted)]">· {cartCount} {cartCount === 1 ? "товар" : cartCount < 5 ? "товара" : "товаров"}</span>
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* список товаров */}
        <div className="space-y-3">
          {items.map(({ item, product }) => (
            <div key={item.productId} className="anim-fade-up flex gap-4 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4">
              <button onClick={() => navigate({ page: "product", productId: product.id })} className="shrink-0 overflow-hidden rounded-2xl">
                <ProductVisual product={product} className="h-24 w-24 sm:h-28 sm:w-28" iconSize={36} />
              </button>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <button
                      onClick={() => navigate({ page: "product", productId: product.id })}
                      className="font-display text-left text-sm font-bold leading-snug transition-colors hover:text-brand sm:text-base"
                    >
                      {product.name}
                    </button>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      {[item.variant, item.color].filter(Boolean).join(" · ") || product.brand}
                    </p>
                  </div>
                  <button
                    aria-label="Удалить из корзины"
                    onClick={() => removeFromCart(item.productId)}
                    className="shrink-0 rounded-lg p-1.5 text-[var(--muted)] transition-colors hover:bg-rose-500/10 hover:text-rose-400"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <div className="flex items-center rounded-xl border border-[var(--line-strong)]">
                    <button aria-label="Меньше" onClick={() => setQty(item.productId, item.qty - 1)} className="flex h-9 w-9 items-center justify-center text-[var(--muted)] hover:text-brand"><Minus size={14} /></button>
                    <span className="w-7 text-center text-sm font-bold">{item.qty}</span>
                    <button aria-label="Больше" onClick={() => setQty(item.productId, item.qty + 1)} className="flex h-9 w-9 items-center justify-center text-[var(--muted)] hover:text-brand"><Plus size={14} /></button>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold">{formatPrice(product.price * item.qty)}</p>
                    {product.oldPrice && (
                      <p className="text-xs text-[var(--muted)] line-through">{formatPrice(product.oldPrice * item.qty)}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* промокод */}
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <p className="mb-3 flex items-center gap-2 text-sm font-bold"><Tag size={15} className="text-brand" /> Промокод</p>
            <div className="flex gap-2">
              <input
                value={promoInput}
                onChange={(e) => { setPromoInput(e.target.value); setPromoError(false); }}
                onKeyDown={(e) => e.key === "Enter" && (applyPromo(promoInput) ? setPromoInput("") : setPromoError(true))}
                placeholder="Например, WELCOME10"
                className={`h-11 flex-1 rounded-xl border bg-[var(--card)] px-4 text-sm outline-none transition-colors placeholder:text-[var(--muted)] ${
                  promoError ? "border-rose-400" : "border-[var(--line-strong)] focus:border-brand"
                }`}
              />
              <button
                onClick={() => (applyPromo(promoInput) ? setPromoInput("") : setPromoError(true))}
                className="rounded-xl border border-[var(--line-strong)] px-5 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
              >
                Применить
              </button>
            </div>
            {promoError && <p className="mt-2 text-xs font-semibold text-rose-400">Такого промокода нет. Попробуйте WELCOME10 или TECHRA15.</p>}
            {!promoError && !state.promo && (
              <p className="mt-2 text-xs text-[var(--muted)]">Для демо действуют: {Object.keys(PROMO_CODES).join(", ")}</p>
            )}
          </div>
        </div>

        {/* сводка (desktop, sticky) */}
        <aside className="hidden h-fit rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 lg:sticky lg:top-24 lg:block">
          <h2 className="font-display mb-5 text-lg font-bold">Ваш заказ</h2>
          {summary}
        </aside>
      </div>

      {/* sticky-сводка для мобильных */}
      <div className="glass fixed inset-x-0 bottom-16 z-30 border-t border-[var(--line)] p-4 sm:bottom-0 lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[var(--muted)]">Итого ({cartCount})</p>
            <p className="font-display text-xl font-bold">{formatPrice(cartTotal)}</p>
          </div>
          <BrandButton onClick={() => navigate({ page: "checkout" })}>Оформить <ArrowRight size={15} /></BrandButton>
        </div>
      </div>
    </div>
  );
}
