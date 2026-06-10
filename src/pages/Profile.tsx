import { Award, Gift, Heart, MapPin, Package, Plus, Star } from "lucide-react";
import { useState } from "react";
import { PROFILE_ORDERS, ORDER_STATUS_META } from "../data/mock";
import { formatPrice, productById } from "../data/products";
import { useStore } from "../store";
import { ProductCard } from "../components/ProductCard";
import { Chip, EmptyState, BrandButton } from "../components/ui";

type Tab = "orders" | "favorites" | "addresses";

const ADDRESSES = [
  { title: "Дом", address: "Москва, Ленинский проспект, 42, кв. 17", isDefault: true },
  { title: "Офис", address: "Москва, Пресненская наб., 12, БЦ «Федерация»", isDefault: false },
];

export function Profile() {
  const { state, navigate } = useStore();
  const [tab, setTab] = useState<Tab>("orders");
  /* свежие заказы из этой сессии + мок-история */
  const allOrders = [...state.orders, ...PROFILE_ORDERS];
  const favorites = state.favorites.map(productById).filter((p) => !!p);
  const totalSpent = allOrders.reduce((sum, o) => sum + o.total, 0);
  const bonusPoints = Math.round(totalSpent * 0.05);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-3xl font-bold tracking-tight">Личный кабинет</h1>

      {/* карточка пользователя */}
      <div className="relative mt-8 overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-15 blur-3xl" style={{ background: "var(--brand)" }} />
        <div className="relative flex flex-wrap items-center gap-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-grad font-display text-2xl font-bold text-white glow-brand">
            АП
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-display text-xl font-bold">Александр Петров</h2>
              <Chip tone="warn"><Award size={12} /> Gold-клиент</Chip>
            </div>
            <p className="mt-1 text-sm text-[var(--muted)]">a.petrov@example.com · +7 916 123-45-67 · с нами 2 года</p>
          </div>
          <div className="ml-auto grid grid-cols-3 gap-3 max-sm:w-full">
            {[
              { icon: <Package size={16} />, value: String(allOrders.length), label: "заказов" },
              { icon: <Gift size={16} />, value: new Intl.NumberFormat("ru-RU").format(bonusPoints), label: "бонусов" },
              { icon: <Star size={16} />, value: "5%", label: "кэшбэк" },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] px-5 py-3 text-center">
                <span className="mx-auto mb-1 flex w-fit text-brand">{s.icon}</span>
                <p className="font-display font-bold">{s.value}</p>
                <p className="text-[11px] text-[var(--muted)]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        {/* прогресс до следующего статуса */}
        <div className="relative mt-6">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-[var(--muted)]">Gold</span>
            <span className="text-brand">До Platinum: {formatPrice(Math.max(0, 500000 - totalSpent))}</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--card)]">
            <div className="h-full rounded-full bg-brand-grad transition-all duration-700" style={{ width: `${Math.min(100, (totalSpent / 500000) * 100)}%` }} />
          </div>
        </div>
      </div>

      {/* табы */}
      <div className="mt-8 flex gap-2 border-b border-[var(--line)]">
        {([
          ["orders", `Заказы (${allOrders.length})`],
          ["favorites", `Избранное (${favorites.length})`],
          ["addresses", "Адреса"],
        ] as [Tab, string][]).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`relative px-4 py-3 text-sm font-semibold transition-colors ${tab === key ? "text-brand" : "text-[var(--muted)] hover:text-[var(--text)]"}`}
          >
            {label}
            {tab === key && <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-grad" />}
          </button>
        ))}
      </div>

      <div className="anim-fade-in mt-6">
        {/* история заказов */}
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
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-[var(--muted)]">
                      {order.items.map((i) => `${i.name}${i.qty > 1 ? ` ×${i.qty}` : ""}`).join(", ")}
                    </p>
                  </div>
                  <Chip tone={meta.tone}>{meta.label}</Chip>
                  <p className="font-display min-w-24 text-right font-bold">{formatPrice(order.total)}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* избранное */}
        {tab === "favorites" &&
          (favorites.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {favorites.map((p) => <ProductCard key={p.id} product={p} compact />)}
            </div>
          ) : (
            <EmptyState
              icon={<Heart size={32} />}
              title="Список пуст"
              subtitle="Сохраняйте понравившиеся товары — они появятся здесь и в разделе «Избранное»."
              action={<BrandButton onClick={() => navigate({ page: "catalog" })}>В каталог</BrandButton>}
            />
          ))}

        {/* адреса */}
        {tab === "addresses" && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ADDRESSES.map((a) => (
              <div key={a.title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <div className="flex items-center justify-between">
                  <p className="flex items-center gap-2 font-bold"><MapPin size={15} className="text-brand" /> {a.title}</p>
                  {a.isDefault && <Chip tone="brand">Основной</Chip>}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{a.address}</p>
              </div>
            ))}
            <button className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--line-strong)] text-sm font-semibold text-[var(--muted)] transition-colors hover:border-brand hover:text-brand">
              <Plus size={20} /> Добавить адрес
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
