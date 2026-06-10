import {
  BadgeCheck,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Scale,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PRODUCTS, categoryName, discountPercent, formatPrice, productById } from "../data/products";
import { reviewsFor } from "../data/mock";
import { useStore } from "../store";
import { ProductCard } from "../components/ProductCard";
import { ProductVisual } from "../components/ProductVisual";
import { BrandButton, Chip, GhostButton, SectionHeader, Stars } from "../components/ui";

type Tab = "specs" | "reviews" | "delivery";

export function ProductPage() {
  const { state, navigate, addToCart, toggleFavorite, toggleCompare } = useStore();
  const product = productById(state.route.productId ?? "");

  const [view, setView] = useState(0);
  const [variant, setVariant] = useState<string | undefined>();
  const [color, setColor] = useState<string | undefined>();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<Tab>("specs");

  /* сброс выбора при смене товара */
  useEffect(() => {
    setView(0);
    setVariant(product?.variants?.options[0]);
    setColor(product?.colors?.[0]?.name);
    setQty(1);
    setTab("specs");
  }, [product?.id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold">Товар не найден</h1>
        <BrandButton className="mt-6" onClick={() => navigate({ page: "catalog" })}>В каталог</BrandButton>
      </div>
    );
  }

  const isFavorite = state.favorites.includes(product.id);
  const isCompared = state.compare.includes(product.id);
  const inCart = state.cart.some((i) => i.productId === product.id);
  const discount = discountPercent(product);
  const reviews = reviewsFor(product.id);
  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* хлебные крошки */}
      <nav className="mt-8 flex items-center gap-1.5 text-xs text-[var(--muted)]">
        <button onClick={() => navigate({ page: "home" })} className="hover:text-brand">Главная</button>
        <ChevronRight size={12} />
        <button onClick={() => navigate({ page: "catalog" })} className="hover:text-brand">Каталог</button>
        <ChevronRight size={12} />
        <button onClick={() => navigate({ page: "catalog", category: product.category })} className="hover:text-brand">
          {categoryName(product.category)}
        </button>
        <ChevronRight size={12} />
        <span className="truncate text-[var(--text)]">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        {/* ── галерея ──────────────────────────────────────────── */}
        <div className="anim-fade-up">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--line)]">
            <ProductVisual product={product} view={view} className="aspect-square w-full" iconSize={150} />
            <div className="absolute left-4 top-4 flex gap-2">
              {discount > 0 && <Chip tone="danger">−{discount}%</Chip>}
              {product.isNew && <Chip tone="brand">Новинка</Chip>}
              {product.isHit && <Chip tone="warn">Хит продаж</Chip>}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`overflow-hidden rounded-2xl border-2 transition-all ${
                  view === v ? "border-[var(--brand)] glow-brand" : "border-[var(--line)] opacity-60 hover:opacity-100"
                }`}
              >
                <ProductVisual product={product} view={v} className="aspect-[4/3] w-full" iconSize={36} />
              </button>
            ))}
          </div>
        </div>

        {/* ── информация ───────────────────────────────────────── */}
        <div className="anim-fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{product.brand}</p>
          <h1 className="font-display mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{product.name}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
            <Stars rating={product.rating} size={16} />
            <span className="font-bold">{product.rating}</span>
            <button onClick={() => setTab("reviews")} className="text-[var(--muted)] underline-offset-2 hover:text-brand hover:underline">
              {product.reviewsCount} отзывов
            </button>
            {product.inStock ? (
              <span className="font-semibold text-[var(--success)]">● В наличии{product.stockLeft ? ` · ${product.stockLeft} шт.` : ""}</span>
            ) : (
              <span className="font-semibold text-[var(--muted)]">○ Под заказ · 5–7 дней</span>
            )}
          </div>

          <p className="mt-4 leading-relaxed text-[var(--muted)]">{product.description}</p>

          {/* цена */}
          <div className="mt-6 flex items-end gap-3">
            <span className="font-display text-4xl font-bold">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="mb-1 text-lg text-[var(--muted)] line-through">{formatPrice(product.oldPrice)}</span>
            )}
            {discount > 0 && (
              <span className="mb-1.5 rounded-lg bg-rose-500/15 px-2 py-0.5 text-sm font-bold text-rose-400">
                выгода {formatPrice(product.oldPrice! - product.price)}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-[var(--muted)]">
            или <span className="font-semibold text-brand">{formatPrice(Math.round(product.price / 4))} × 4 платежа</span> без переплат
          </p>

          {/* варианты */}
          {product.variants && (
            <div className="mt-6">
              <p className="mb-2.5 text-sm font-bold">{product.variants.label}</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setVariant(opt)}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                      variant === opt
                        ? "border-[var(--brand)] bg-brand-grad text-white glow-brand"
                        : "border-[var(--line-strong)] hover:border-brand"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* цвета */}
          {product.colors && (
            <div className="mt-5">
              <p className="mb-2.5 text-sm font-bold">
                Цвет: <span className="font-normal text-[var(--muted)]">{color}</span>
              </p>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    aria-label={c.name}
                    title={c.name}
                    onClick={() => setColor(c.name)}
                    className={`h-10 w-10 rounded-full border-2 transition-all hover:scale-110 ${
                      color === c.name ? "border-[var(--brand)] ring-2 ring-[var(--brand)]/30" : "border-[var(--line-strong)]"
                    }`}
                    style={{ background: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* количество + действия */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-2xl border border-[var(--line-strong)]">
              <button aria-label="Меньше" onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-12 w-11 items-center justify-center text-[var(--muted)] transition-colors hover:text-brand">
                <Minus size={16} />
              </button>
              <span className="w-8 text-center font-display font-bold">{qty}</span>
              <button aria-label="Больше" onClick={() => setQty(qty + 1)} className="flex h-12 w-11 items-center justify-center text-[var(--muted)] transition-colors hover:text-brand">
                <Plus size={16} />
              </button>
            </div>
            <BrandButton
              disabled={!product.inStock}
              className="h-12 flex-1 sm:flex-none sm:px-10"
              onClick={() => {
                if (inCart) navigate({ page: "cart" });
                else addToCart(product.id, { qty, variant, color });
              }}
            >
              <ShoppingCart size={17} /> {inCart ? "Перейти в корзину" : "В корзину"}
            </BrandButton>
            <GhostButton className="h-12 w-12 !px-0" active={isFavorite} onClick={() => toggleFavorite(product.id)}>
              <Heart size={18} className={isFavorite ? "fill-current text-rose-400" : ""} />
            </GhostButton>
            <GhostButton className="h-12 w-12 !px-0" active={isCompared} onClick={() => toggleCompare(product.id)}>
              <Scale size={18} />
            </GhostButton>
          </div>

          {/* доставка и гарантия */}
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
              <Truck size={18} className="mt-0.5 shrink-0 text-brand" />
              <div>
                <p className="text-sm font-bold">Доставка</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">{state.brand.deliveryNote}. Бесплатно от 5 000 ₽.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-brand" />
              <div>
                <p className="text-sm font-bold">Гарантия 2 года</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">Официальная гарантия производителя + обмен в течение 14 дней.</p>
              </div>
            </div>
          </div>

          {/* почему стоит выбрать */}
          <div className="mt-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <h3 className="font-display mb-3 font-bold">Почему стоит выбрать</h3>
            <ul className="space-y-2.5">
              {product.whyChoose.map((reason) => (
                <li key={reason} className="flex items-center gap-3 text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-grad text-white">
                    <BadgeCheck size={13} />
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── табы: характеристики / отзывы / доставка ─────────────── */}
      <div className="mt-14">
        <div className="flex gap-2 border-b border-[var(--line)]">
          {([
            ["specs", "Характеристики"],
            ["reviews", `Отзывы (${product.reviewsCount})`],
            ["delivery", "Доставка и оплата"],
          ] as [Tab, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`relative px-4 py-3 text-sm font-semibold transition-colors ${
                tab === key ? "text-brand" : "text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              {label}
              {tab === key && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-grad" />}
            </button>
          ))}
        </div>

        <div className="anim-fade-in mt-6">
          {tab === "specs" && (
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] sm:grid-cols-2">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between gap-4 bg-[var(--surface)] px-5 py-3.5">
                  <dt className="text-sm text-[var(--muted)]">{key.replaceAll("_", " ")}</dt>
                  <dd className="text-right text-sm font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {tab === "reviews" && (
            <div className="grid gap-4 md:grid-cols-3">
              {reviews.map((review, i) => (
                <figure key={i} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold">{review.author}</p>
                    <Stars rating={review.rating} size={13} />
                  </div>
                  <p className="mt-1 text-xs text-[var(--muted)]">{review.date} · Покупка подтверждена</p>
                  <blockquote className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{review.text}</blockquote>
                </figure>
              ))}
            </div>
          )}

          {tab === "delivery" && (
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: "Курьером сегодня", text: `${state.brand.deliveryNote}. Заказы до 18:00 — день в день, бесплатно от 5 000 ₽.` },
                { title: "Самовывоз — через час", text: `Бесплатно из магазина по адресу: ${state.brand.city}. Заказ резервируется на 48 часов.` },
                { title: "Оплата как удобно", text: "Картой онлайн, при получении, по СБП или частями на 4 месяца без переплат." },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                  <p className="font-display font-bold">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── похожие товары ───────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="mt-16">
          <SectionHeader title="Похожие товары" subtitle={`Ещё из категории «${categoryName(product.category)}»`} />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} compact />)}
          </div>
        </section>
      )}
    </div>
  );
}
