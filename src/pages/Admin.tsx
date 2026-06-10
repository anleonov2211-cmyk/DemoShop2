import {
  BarChart3,
  Boxes,
  LayoutDashboard,
  Moon,
  Package,
  Palette,
  Rocket,
  ShoppingBag,
  Sun,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import { MOCK_ORDERS, ORDER_STATUS_META, TRAFFIC_SOURCES, WEEK_REVENUE } from "../data/mock";
import { CATEGORIES, PRODUCTS, categoryName, formatPrice } from "../data/products";
import { ACCENTS, useStore } from "../store";
import { ProductVisual } from "../components/ProductVisual";
import { Chip } from "../components/ui";
import type { AccentKey } from "../types";

type Tab = "dashboard" | "orders" | "products" | "analytics" | "brand";

const TABS: { key: Tab; label: string; icon: React.ReactNode }[] = [
  { key: "dashboard", label: "Дашборд", icon: <LayoutDashboard size={16} /> },
  { key: "orders", label: "Заказы", icon: <ShoppingBag size={16} /> },
  { key: "products", label: "Товары", icon: <Boxes size={16} /> },
  { key: "analytics", label: "Аналитика", icon: <BarChart3 size={16} /> },
  { key: "brand", label: "Настройки бренда", icon: <Palette size={16} /> },
];

export function Admin() {
  const { state, setBrand, toast } = useStore();
  const [tab, setTab] = useState<Tab>("dashboard");

  /* заказы из сессии демо + мок-история */
  const sessionOrders = state.orders.map((o) => ({ ...o, customer: o.customer || "Гость демо" }));
  const allOrders = [...sessionOrders, ...MOCK_ORDERS];
  const revenue = allOrders.filter((o) => o.status !== "cancelled").reduce((sum, o) => sum + o.total, 0);
  const avgOrder = Math.round(revenue / Math.max(1, allOrders.length));
  const popular = [...PRODUCTS].sort((a, b) => b.popularity - a.popularity).slice(0, 5);
  const maxWeek = Math.max(...WEEK_REVENUE.map((d) => d.value));

  const kpis = [
    { icon: <Wallet size={18} />, label: "Выручка за неделю", value: formatPrice(revenue), delta: "+18% к прошлой" },
    { icon: <ShoppingBag size={18} />, label: "Заказов", value: String(allOrders.length), delta: `+${sessionOrders.length || 2} сегодня` },
    { icon: <Package size={18} />, label: "Товаров в каталоге", value: String(PRODUCTS.length), delta: `${PRODUCTS.filter((p) => p.inStock).length} в наличии` },
    { icon: <TrendingUp size={18} />, label: "Средний чек", value: formatPrice(avgOrder), delta: "+6% к прошлой" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-3xl font-bold tracking-tight">Панель владельца</h1>
            <Chip tone="brand">Демо</Chip>
          </div>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Так выглядит магазин изнутри: заказы, каталог и аналитика — в одном месте.
          </p>
        </div>
      </div>

      {/* табы */}
      <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto border-b border-[var(--line)] pb-px">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`relative flex shrink-0 items-center gap-2 px-4 py-3 text-sm font-semibold transition-colors ${
              tab === t.key ? "text-brand" : "text-[var(--muted)] hover:text-[var(--text)]"
            }`}
          >
            {t.icon} {t.label}
            {tab === t.key && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-grad" />}
          </button>
        ))}
      </div>

      <div className="anim-fade-in mt-8">
        {/* ── ДАШБОРД ─────────────────────────────────────────── */}
        {tab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {kpis.map((kpi) => (
                <div key={kpi.label} className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-grad text-white">{kpi.icon}</span>
                  <p className="font-display mt-4 text-2xl font-bold">{kpi.value}</p>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">{kpi.label}</p>
                  <p className="mt-1.5 text-xs font-bold text-[var(--success)]">{kpi.delta}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              {/* график выручки */}
              <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold">Выручка по дням</h3>
                  <span className="text-xs text-[var(--muted)]">тыс. ₽ · текущая неделя</span>
                </div>
                <div className="mt-6 flex h-44 items-end gap-3">
                  {WEEK_REVENUE.map((d, i) => (
                    <div key={d.day} className="group flex flex-1 flex-col items-center gap-2">
                      <span className="text-xs font-bold opacity-0 transition-opacity group-hover:opacity-100">{d.value}</span>
                      <div
                        className="anim-bar w-full rounded-t-xl bg-brand-grad transition-all group-hover:brightness-125"
                        style={{ height: `${(d.value / maxWeek) * 100}%`, animationDelay: `${i * 60}ms` }}
                      />
                      <span className="text-xs text-[var(--muted)]">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* популярные товары */}
              <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
                <h3 className="font-display font-bold">Популярные товары</h3>
                <ul className="mt-4 space-y-3">
                  {popular.map((p, i) => (
                    <li key={p.id} className="flex items-center gap-3">
                      <span className="font-display w-5 text-sm font-bold text-[var(--muted)]">{i + 1}</span>
                      <ProductVisual product={p} className="h-10 w-10 rounded-xl" iconSize={18} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">{p.name}</p>
                        <p className="text-xs text-[var(--muted)]">{p.popularity} продаж · {formatPrice(p.price)}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* последние заказы */}
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <h3 className="font-display font-bold">Последние заказы</h3>
              <div className="no-scrollbar mt-4 overflow-x-auto">
                <table className="w-full min-w-[560px] text-sm">
                  <thead>
                    <tr className="text-left text-xs uppercase tracking-wider text-[var(--muted)]">
                      <th className="pb-3 font-semibold">Заказ</th>
                      <th className="pb-3 font-semibold">Клиент</th>
                      <th className="pb-3 font-semibold">Состав</th>
                      <th className="pb-3 font-semibold">Статус</th>
                      <th className="pb-3 text-right font-semibold">Сумма</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allOrders.slice(0, 6).map((order) => {
                      const meta = ORDER_STATUS_META[order.status];
                      return (
                        <tr key={order.id} className="border-t border-[var(--line)]">
                          <td className="py-3.5 font-bold text-brand">{order.id}</td>
                          <td className="py-3.5">{order.customer}</td>
                          <td className="max-w-56 truncate py-3.5 text-[var(--muted)]">
                            {order.items.map((i) => i.name).join(", ")}
                          </td>
                          <td className="py-3.5"><Chip tone={meta.tone}>{meta.label}</Chip></td>
                          <td className="py-3.5 text-right font-bold">{formatPrice(order.total)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── ЗАКАЗЫ ──────────────────────────────────────────── */}
        {tab === "orders" && (
          <div className="space-y-3">
            {allOrders.map((order) => {
              const meta = ORDER_STATUS_META[order.status];
              return (
                <div key={order.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                  <div className="min-w-28">
                    <p className="font-display font-bold text-brand">{order.id}</p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{order.date}</p>
                  </div>
                  <div className="min-w-36">
                    <p className="text-sm font-semibold">{order.customer}</p>
                    <p className="text-xs text-[var(--muted)]">{order.items.reduce((s, i) => s + i.qty, 0)} поз.</p>
                  </div>
                  <p className="min-w-0 flex-1 truncate text-sm text-[var(--muted)]">
                    {order.items.map((i) => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ""}`).join(", ")}
                  </p>
                  <Chip tone={meta.tone}>{meta.label}</Chip>
                  <p className="font-display min-w-24 text-right font-bold">{formatPrice(order.total)}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* ── ТОВАРЫ ──────────────────────────────────────────── */}
        {tab === "products" && (
          <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display font-bold">Управление каталогом · {PRODUCTS.length} позиций</h3>
              <button
                onClick={() => toast({ kind: "info", title: "Демо-режим", subtitle: "Добавление товаров доступно в полной версии" })}
                className="rounded-xl bg-brand-grad px-4 py-2 text-xs font-semibold text-white transition-all hover:brightness-110"
              >
                + Добавить товар
              </button>
            </div>
            <div className="no-scrollbar mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-[var(--muted)]">
                    <th className="pb-3 font-semibold">Товар</th>
                    <th className="pb-3 font-semibold">Категория</th>
                    <th className="pb-3 font-semibold">Наличие</th>
                    <th className="pb-3 font-semibold">Рейтинг</th>
                    <th className="pb-3 text-right font-semibold">Цена</th>
                  </tr>
                </thead>
                <tbody>
                  {PRODUCTS.map((p) => (
                    <tr key={p.id} className="border-t border-[var(--line)]">
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <ProductVisual product={p} className="h-9 w-9 rounded-lg" iconSize={16} />
                          <span className="font-semibold">{p.name}</span>
                        </div>
                      </td>
                      <td className="py-3 text-[var(--muted)]">{categoryName(p.category)}</td>
                      <td className="py-3">
                        {p.inStock ? <Chip tone="ok">В наличии</Chip> : <Chip tone="muted">Под заказ</Chip>}
                      </td>
                      <td className="py-3 text-[var(--muted)]">★ {p.rating}</td>
                      <td className="py-3 text-right font-bold">{formatPrice(p.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── АНАЛИТИКА ───────────────────────────────────────── */}
        {tab === "analytics" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <h3 className="font-display font-bold">Источники трафика</h3>
              <div className="mt-5 space-y-4">
                {TRAFFIC_SOURCES.map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold">{s.name}</span>
                      <span className="text-[var(--muted)]">{s.percent}%</span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[var(--card)]">
                      <div className="h-full rounded-full bg-brand-grad transition-all duration-700" style={{ width: `${s.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6">
              <h3 className="font-display font-bold">Продажи по категориям</h3>
              <div className="mt-5 space-y-4">
                {CATEGORIES.map((c) => {
                  const items = PRODUCTS.filter((p) => p.category === c.id);
                  const share = Math.round((items.reduce((s, p) => s + p.popularity, 0) / PRODUCTS.reduce((s, p) => s + p.popularity, 0)) * 100);
                  return (
                    <div key={c.id}>
                      <div className="flex justify-between text-sm">
                        <span className="font-semibold">{c.emoji} {c.name}</span>
                        <span className="text-[var(--muted)]">{share}%</span>
                      </div>
                      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[var(--card)]">
                        <div className="h-full rounded-full bg-brand-grad transition-all duration-700" style={{ width: `${share}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 lg:col-span-2">
              <h3 className="font-display font-bold">Воронка продаж за неделю</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-4">
                {[
                  { label: "Визиты", value: "12 480", percent: 100 },
                  { label: "Просмотры товаров", value: "6 920", percent: 55 },
                  { label: "Добавили в корзину", value: "1 870", percent: 15 },
                  { label: "Оформили заказ", value: "486", percent: 4 },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
                    <p className="font-display text-xl font-bold">{s.value}</p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{s.label}</p>
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--line)]">
                      <div className="h-full rounded-full bg-brand-grad" style={{ width: `${s.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── НАСТРОЙКИ БРЕНДА (white-label) ──────────────────── */}
        {tab === "brand" && (
          <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
            <div className="space-y-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
              <div>
                <h3 className="font-display flex items-center gap-2 text-lg font-bold"><Rocket size={18} className="text-brand" /> White-label настройки</h3>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  Меняйте параметры — витрина обновляется мгновенно. Так платформа адаптируется под любой бренд.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Название магазина</span>
                  <input
                    value={state.brand.name}
                    onChange={(e) => setBrand({ name: e.target.value })}
                    className="h-12 w-full rounded-xl border border-[var(--line-strong)] bg-[var(--card)] px-4 text-sm outline-none focus:border-brand"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Слоган</span>
                  <input
                    value={state.brand.tagline}
                    onChange={(e) => setBrand({ tagline: e.target.value })}
                    className="h-12 w-full rounded-xl border border-[var(--line-strong)] bg-[var(--card)] px-4 text-sm outline-none focus:border-brand"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Телефон</span>
                  <input
                    value={state.brand.phone}
                    onChange={(e) => setBrand({ phone: e.target.value })}
                    className="h-12 w-full rounded-xl border border-[var(--line-strong)] bg-[var(--card)] px-4 text-sm outline-none focus:border-brand"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-semibold">Email</span>
                  <input
                    value={state.brand.email}
                    onChange={(e) => setBrand({ email: e.target.value })}
                    className="h-12 w-full rounded-xl border border-[var(--line-strong)] bg-[var(--card)] px-4 text-sm outline-none focus:border-brand"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-sm font-semibold">Адрес и формат доставки</span>
                  <input
                    value={state.brand.deliveryNote}
                    onChange={(e) => setBrand({ deliveryNote: e.target.value })}
                    className="h-12 w-full rounded-xl border border-[var(--line-strong)] bg-[var(--card)] px-4 text-sm outline-none focus:border-brand"
                  />
                </label>
              </div>

              {/* акцентный цвет */}
              <div>
                <span className="mb-2.5 block text-sm font-semibold">Фирменный цвет</span>
                <div className="flex flex-wrap gap-3">
                  {(Object.entries(ACCENTS) as [AccentKey, (typeof ACCENTS)[AccentKey]][]).map(([key, accent]) => (
                    <button
                      key={key}
                      title={accent.name}
                      onClick={() => setBrand({ accent: key })}
                      className={`flex items-center gap-2.5 rounded-2xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                        state.brand.accent === key ? "border-[var(--brand)] glow-brand" : "border-[var(--line)] hover:border-[var(--line-strong)]"
                      }`}
                    >
                      <span className="h-5 w-5 rounded-full" style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.to})` }} />
                      {accent.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* тема + баннер */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <span className="mb-2.5 block text-sm font-semibold">Тема витрины</span>
                  <div className="flex gap-2">
                    {([["dark", "Тёмная", <Moon key="m" size={15} />], ["light", "Светлая", <Sun key="s" size={15} />]] as const).map(([key, label, icon]) => (
                      <button
                        key={key}
                        onClick={() => setBrand({ theme: key })}
                        className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                          state.brand.theme === key ? "border-transparent bg-brand-grad text-white glow-brand" : "border-[var(--line-strong)] hover:border-brand"
                        }`}
                      >
                        {icon} {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="mb-2.5 block text-sm font-semibold">Промо-баннер сверху</span>
                  <label className="flex h-12 cursor-pointer items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] px-4">
                    <span className="text-sm font-semibold">{state.brand.showTopBanner ? "Показывается" : "Скрыт"}</span>
                    <button
                      role="switch"
                      aria-checked={state.brand.showTopBanner}
                      onClick={() => setBrand({ showTopBanner: !state.brand.showTopBanner })}
                      className={`relative h-6 w-11 rounded-full transition-colors ${state.brand.showTopBanner ? "bg-brand-grad" : "bg-[var(--line-strong)]"}`}
                    >
                      <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${state.brand.showTopBanner ? "left-[1.4rem]" : "left-0.5"}`} />
                    </button>
                  </label>
                </div>
              </div>
            </div>

            {/* живое превью */}
            <aside className="h-fit space-y-4 lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)]">
                <div className="bg-brand-grad px-5 py-2 text-center text-[10px] font-semibold text-white">
                  {state.brand.showTopBanner ? "−10% на первый заказ по промокоду WELCOME10" : "Промо-баннер выключен"}
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-grad text-white">
                      <Rocket size={14} />
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold leading-none">{state.brand.name || "Ваш магазин"}</p>
                      <p className="mt-0.5 text-[10px] text-[var(--muted)]">{state.brand.tagline}</p>
                    </div>
                  </div>
                  <div className="mt-4 rounded-xl bg-[var(--card)] p-4">
                    <p className="font-display text-lg font-bold leading-tight">
                      Техника, которую <span className="text-brand-grad">выбирают за минуты</span>
                    </p>
                    <span className="mt-3 inline-block rounded-lg bg-brand-grad px-3.5 py-1.5 text-[11px] font-semibold text-white">
                      Смотреть каталог
                    </span>
                  </div>
                  <p className="mt-3 text-[10px] text-[var(--muted)]">
                    {state.brand.phone} · {state.brand.email}
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-dashed border-[var(--line-strong)] p-4 text-xs leading-relaxed text-[var(--muted)]">
                <span className="font-bold text-[var(--text)]">Живое превью.</span> Все изменения уже применены к настоящей витрине —
                откройте главную и убедитесь. Готово к адаптации под ваш бренд за 7 дней.
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
