import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  Flame,
  Headset,
  Quote,
  Rocket,
  ShieldCheck,
  Sparkles,
  Store,
  Timer,
  Truck,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, formatPrice } from "../data/products";
import { TESTIMONIALS } from "../data/mock";
import { useStore } from "../store";
import { ProductCard } from "../components/ProductCard";
import { ProductVisual } from "../components/ProductVisual";
import { SectionHeader, Stars } from "../components/ui";

const TRUST_BADGES = [
  { icon: <Truck size={20} />, title: "Быстрая доставка", text: "По городу — день в день" },
  { icon: <ShieldCheck size={20} />, title: "Гарантия", text: "Официальная, до 2 лет" },
  { icon: <BadgeCheck size={20} />, title: "Оригинальная техника", text: "Прямые поставки" },
  { icon: <CreditCard size={20} />, title: "Оплата частями", text: "0% на 4 месяца" },
];

const ADVANTAGES = [
  { icon: <Timer size={22} />, title: "Доставим сегодня", text: "Заказы до 18:00 привозим в день оформления. Курьер позвонит за час и привезёт точно ко времени." },
  { icon: <ShieldCheck size={22} />, title: "Только оригинал", text: "Работаем с официальными дистрибьюторами. Каждое устройство проходит проверку перед отправкой." },
  { icon: <CreditCard size={22} />, title: "Честная рассрочка", text: "Оплата частями без переплат и скрытых комиссий. Одобрение за 2 минуты прямо в корзине." },
  { icon: <Headset size={22} />, title: "Живая поддержка", text: "Отвечаем за 30 секунд в чате и помогаем с выбором, настройкой и гарантийными случаями." },
];

export function Home() {
  const { navigate } = useStore();
  const hits = PRODUCTS.filter((p) => p.isHit).slice(0, 4);
  const fresh = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const heroProducts = [
    PRODUCTS.find((p) => p.id === "iphone-16-pro")!,
    PRODUCTS.find((p) => p.id === "macbook-pro-14")!,
    PRODUCTS.find((p) => p.id === "ps5-pro")!,
  ];
  const saleProducts = [...PRODUCTS]
    .filter((p) => p.oldPrice)
    .sort((a, b) => (1 - b.price / b.oldPrice!) - (1 - a.price / a.oldPrice!))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative mt-6 overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)]">
        {/* фоновые свечения */}
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full opacity-25 blur-3xl" style={{ background: "var(--brand)" }} />
        <div className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full opacity-20 blur-3xl" style={{ background: "var(--brand-2)" }} />

        <div className="relative grid gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center lg:p-16">
          <div className="anim-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-1.5 text-xs font-semibold text-brand">
              <Sparkles size={13} /> Новые флагманы 2026 уже в наличии
            </span>
            <h1 className="font-display mt-6 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Техника, которую
              <br />
              <span className="text-brand-grad">выбирают за минуты</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              Умный каталог, честные цены и доставка день в день. Сравнивайте, выбирайте и получайте — без походов по магазинам.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => navigate({ page: "catalog" })}
                className="inline-flex items-center gap-2 rounded-2xl bg-brand-grad px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 glow-brand"
              >
                Смотреть каталог <ArrowRight size={16} />
              </button>
              <button
                onClick={() => navigate({ page: "catalog" })}
                className="inline-flex items-center gap-2 rounded-2xl border border-[var(--line-strong)] px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
              >
                <Flame size={16} /> Хиты продаж
              </button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-[var(--muted)]">
              <div><span className="font-display block text-xl font-bold text-[var(--text)]">24 000+</span>довольных клиентов</div>
              <div className="h-8 w-px bg-[var(--line-strong)]" />
              <div><span className="font-display block text-xl font-bold text-[var(--text)]">4.9</span>рейтинг магазина</div>
              <div className="h-8 w-px bg-[var(--line-strong)]" />
              <div><span className="font-display block text-xl font-bold text-[var(--text)]">2 года</span>гарантии</div>
            </div>
          </div>

          {/* флагманы */}
          <div className="relative grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate({ page: "product", productId: heroProducts[0].id })}
              className="anim-float group relative row-span-2 overflow-hidden rounded-3xl border border-[var(--line)] text-left transition-all hover:border-[var(--line-strong)]"
            >
              <ProductVisual product={heroProducts[0]} className="h-full min-h-[320px] w-full" iconSize={96} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 pt-12">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Флагман</p>
                <p className="font-display mt-1 font-bold text-white">{heroProducts[0].name}</p>
                <p className="mt-1 text-sm font-semibold text-white/90">{formatPrice(heroProducts[0].price)}</p>
              </div>
            </button>
            {heroProducts.slice(1).map((p, i) => (
              <button
                key={p.id}
                onClick={() => navigate({ page: "product", productId: p.id })}
                className="group relative overflow-hidden rounded-3xl border border-[var(--line)] text-left transition-all hover:border-[var(--line-strong)]"
                style={{ animation: `float-slow ${7 + i}s ease-in-out infinite` }}
              >
                <ProductVisual product={p} view={i + 1} className="h-44 w-full" iconSize={56} />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10">
                  <p className="font-display text-sm font-bold text-white">{p.name}</p>
                  <p className="text-xs font-semibold text-white/80">{formatPrice(p.price)}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── бейджи доверия ───────────────────────────────────── */}
      <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {TRUST_BADGES.map((b) => (
          <div key={b.title} className="flex items-center gap-3.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 transition-all hover:border-[var(--line-strong)]">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-grad text-white">{b.icon}</span>
            <div>
              <p className="text-sm font-bold">{b.title}</p>
              <p className="text-xs text-[var(--muted)]">{b.text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ── категории ────────────────────────────────────────── */}
      <section className="mt-16">
        <SectionHeader title="Популярные категории" subtitle="Всё для дома, работы и развлечений" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CATEGORIES.map((c) => {
            const count = PRODUCTS.filter((p) => p.category === c.id).length;
            return (
              <button
                key={c.id}
                onClick={() => navigate({ page: "catalog", category: c.id })}
                className="group flex flex-col items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand"
              >
                <span className="text-3xl transition-transform duration-300 group-hover:scale-125">{c.emoji}</span>
                <div>
                  <p className="text-sm font-bold transition-colors group-hover:text-brand">{c.name}</p>
                  <p className="text-xs text-[var(--muted)]">{count} товаров</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ── акции ────────────────────────────────────────────── */}
      <section className="mt-16">
        <SectionHeader
          title="Сейчас по акции"
          subtitle="Скидки до 21% на флагманы — пока действуют поставки по старым ценам"
          action={
            <button onClick={() => navigate({ page: "catalog" })} className="flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
              Все акции <ArrowRight size={15} />
            </button>
          }
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {saleProducts.map((p) => <ProductCard key={p.id} product={p} compact />)}
        </div>
      </section>

      {/* ── хиты продаж ──────────────────────────────────────── */}
      <section className="mt-16">
        <SectionHeader
          title="Хиты продаж"
          subtitle="То, что покупают чаще всего на этой неделе"
          action={
            <button onClick={() => navigate({ page: "catalog" })} className="flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
              Весь каталог <ArrowRight size={15} />
            </button>
          }
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hits.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* ── новинки ──────────────────────────────────────────── */}
      <section className="mt-16">
        <SectionHeader title="Новинки" subtitle="Только что появились в продаже" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fresh.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* ── преимущества ─────────────────────────────────────── */}
      <section className="mt-16">
        <SectionHeader title="Почему нас выбирают" subtitle="Сервис, ради которого возвращаются" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((a) => (
            <div key={a.title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--line-strong)]">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-grad text-white glow-brand">{a.icon}</span>
              <h3 className="font-display font-bold">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{a.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── отзывы ───────────────────────────────────────────── */}
      <section className="mt-16">
        <SectionHeader title="Отзывы покупателей" subtitle="4.9 из 5 — средняя оценка за последние 90 дней" />
        <div className="grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.author} className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <Quote size={22} className="mb-4 text-brand" />
              <blockquote className="flex-1 text-sm leading-relaxed text-[var(--muted)]">{t.text}</blockquote>
              <figcaption className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-4">
                <div>
                  <p className="text-sm font-bold">{t.author}</p>
                  <p className="text-xs text-[var(--muted)]">{t.role}</p>
                </div>
                <Stars rating={t.rating} />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── white-label блок для бизнеса ─────────────────────── */}
      <section className="relative mt-16 overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--surface)] p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl" style={{ background: "var(--brand-2)" }} />
        <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-4 py-1.5 text-xs font-semibold text-brand">
              <Store size={13} /> Для владельцев бизнеса
            </span>
            <h2 className="font-display mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
              Такой магазин — <span className="text-brand-grad">под вашим брендом</span>
            </h2>
            <p className="mt-4 max-w-md text-[var(--muted)]">
              Это демо white-label платформы. Каталог, корзина, заказы и аналитика — в одном решении, готовом к адаптации под ваш бренд.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Запуск магазина за 7 дней",
                "Своя айдентика: логотип, цвета, баннеры",
                "Подходит для розницы, локальных магазинов и сетей",
                "Админка с заказами и аналитикой из коробки",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-grad text-white">
                    <BadgeCheck size={13} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <button
              onClick={() => navigate({ page: "admin" })}
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-brand-grad px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 glow-brand"
            >
              <Rocket size={16} /> Открыть демо-админку
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: "7 дней", label: "от брифа до запуска" },
              { value: "100%", label: "ваша айдентика" },
              { value: "24/7", label: "приём заказов" },
              { value: "1 клик", label: "смена темы и цвета" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 text-center">
                <p className="font-display text-2xl font-bold text-brand-grad">{s.value}</p>
                <p className="mt-1 text-xs text-[var(--muted)]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
