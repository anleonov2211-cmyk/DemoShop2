import { Mail, MapPin, Phone, Rocket, Zap } from "lucide-react";
import { CATEGORIES } from "../data/products";
import { useStore } from "../store";

export function Footer() {
  const { state, navigate } = useStore();

  return (
    <footer className="mt-20 border-t border-[var(--line)] bg-[var(--surface)] pb-24 sm:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          {/* бренд */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-grad text-white">
                <Zap size={18} strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-bold">{state.brand.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
              {state.brand.tagline}. Оригинальная техника с официальной гарантией, доставкой день в день и оплатой частями.
            </p>
          </div>

          {/* категории */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--muted)]">Каталог</h4>
            <ul className="space-y-2.5">
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => navigate({ page: "catalog", category: c.id })}
                    className="text-sm text-[var(--muted)] transition-colors hover:text-brand"
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* покупателям */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--muted)]">Покупателям</h4>
            <ul className="space-y-2.5 text-sm text-[var(--muted)]">
              <li><button onClick={() => navigate({ page: "profile" })} className="transition-colors hover:text-brand">Личный кабинет</button></li>
              <li><button onClick={() => navigate({ page: "favorites" })} className="transition-colors hover:text-brand">Избранное</button></li>
              <li><button onClick={() => navigate({ page: "compare" })} className="transition-colors hover:text-brand">Сравнение товаров</button></li>
              <li>Доставка и оплата</li>
              <li>Гарантия и возврат</li>
            </ul>
          </div>

          {/* контакты */}
          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-[var(--muted)]">Контакты</h4>
            <ul className="space-y-3 text-sm text-[var(--muted)]">
              <li className="flex items-center gap-2.5"><Phone size={15} className="text-brand" /> {state.brand.phone}</li>
              <li className="flex items-center gap-2.5"><Mail size={15} className="text-brand" /> {state.brand.email}</li>
              <li className="flex items-start gap-2.5"><MapPin size={15} className="mt-0.5 shrink-0 text-brand" /> {state.brand.city}</li>
            </ul>
          </div>
        </div>

        {/* white-label продающая полоса */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] px-6 py-5 sm:flex-row">
          <div className="flex items-center gap-3 text-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-grad text-white">
              <Rocket size={18} />
            </span>
            <p className="text-[var(--muted)]">
              <span className="font-semibold text-[var(--text)]">Это white-label платформа.</span>{" "}
              Запустите такой же магазин под своим брендом за 7 дней.
            </p>
          </div>
          <button
            onClick={() => navigate({ page: "admin" })}
            className="shrink-0 rounded-xl bg-brand-grad px-5 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110 glow-brand"
          >
            Посмотреть демо-админку
          </button>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[var(--line)] pt-6 text-xs text-[var(--muted)] sm:flex-row">
          <p>© 2026 {state.brand.name}. Демо-продукт — все платежи и данные имитированы.</p>
          <p>Каталог · Корзина · Заказы · Аналитика — в одном решении</p>
        </div>
      </div>
    </footer>
  );
}
