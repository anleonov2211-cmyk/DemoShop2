import {
  Heart,
  LayoutDashboard,
  Menu,
  Scale,
  Search,
  ShoppingCart,
  Sparkles,
  User,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { CATEGORIES } from "../data/products";
import { useStore } from "../store";
import type { Page } from "../types";

function IconButton({
  label,
  count,
  active,
  onClick,
  children,
}: {
  label: string;
  count?: number;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
      className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-all hover:scale-105 ${
        active ? "bg-brand-grad text-white glow-brand" : "text-[var(--muted)] hover:bg-[var(--card)] hover:text-[var(--text)]"
      }`}
    >
      {children}
      {count !== undefined && count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white anim-pop">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
  );
}

export function Header() {
  const { state, navigate, setSearch, cartCount } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const page = state.route.page;

  const go = (p: Page) => {
    navigate({ page: p });
    setMenuOpen(false);
  };

  const navLink = (p: Page, label: string) => (
    <button
      onClick={() => go(p)}
      className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
        page === p ? "text-brand" : "text-[var(--muted)] hover:text-[var(--text)]"
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      {/* верхний промо-баннер (управляется из настроек бренда) */}
      {state.brand.showTopBanner && (
        <div className="bg-brand-grad px-4 py-2 text-center text-xs font-semibold text-white">
          <Sparkles size={12} className="mr-1.5 inline" />
          −10% на первый заказ по промокоду WELCOME10 · {state.brand.deliveryNote}
        </div>
      )}

      <header className="glass sticky top-0 z-40 border-b border-[var(--line)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          {/* лого */}
          <button onClick={() => go("home")} className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-grad text-white glow-brand">
              <Zap size={18} strokeWidth={2.5} />
            </span>
            <span className="hidden flex-col items-start sm:flex">
              <span className="font-display text-lg font-bold leading-none tracking-tight">
                {state.brand.name}
              </span>
              <span className="text-[10px] font-medium text-[var(--muted)]">{state.brand.tagline}</span>
            </span>
          </button>

          {/* навигация (desktop) */}
          <nav className="ml-2 hidden items-center lg:flex">
            {navLink("catalog", "Каталог")}
            {navLink("compare", "Сравнение")}
            {navLink("admin", "Для бизнеса")}
          </nav>

          {/* поиск */}
          <div className="relative ml-auto w-full max-w-xs lg:max-w-sm">
            <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            <input
              value={state.search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (page !== "catalog") navigate({ page: "catalog" });
              }}
              placeholder="Поиск: iPhone, PS5, наушники…"
              className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--card)] pl-10 pr-9 text-sm outline-none transition-all placeholder:text-[var(--muted)] focus:border-brand"
            />
            {state.search && (
              <button
                aria-label="Очистить поиск"
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--text)]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* иконки действий */}
          <div className="hidden items-center gap-1 sm:flex">
            <IconButton label="Избранное" count={state.favorites.length} active={page === "favorites"} onClick={() => go("favorites")}>
              <Heart size={18} />
            </IconButton>
            <IconButton label="Сравнение" count={state.compare.length} active={page === "compare"} onClick={() => go("compare")}>
              <Scale size={18} />
            </IconButton>
            <IconButton label="Корзина" count={cartCount} active={page === "cart"} onClick={() => go("cart")}>
              <ShoppingCart size={18} />
            </IconButton>
            <IconButton label="Профиль" active={page === "profile"} onClick={() => go("profile")}>
              <User size={18} />
            </IconButton>
          </div>

          {/* burger (mobile) */}
          <button
            aria-label="Меню"
            onClick={() => setMenuOpen(true)}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--muted)] hover:bg-[var(--card)] lg:hidden"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* мобильное меню */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="anim-fade-in absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="anim-fade-up absolute right-0 top-0 flex h-full w-80 max-w-[85vw] flex-col overflow-y-auto border-l border-[var(--line)] bg-[var(--surface)] p-5">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-display text-lg font-bold">{state.brand.name}</span>
              <button
                aria-label="Закрыть меню"
                onClick={() => setMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--muted)] hover:bg-[var(--card)]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex flex-col gap-1">
              {[
                { p: "catalog" as Page, label: "Каталог", icon: <Search size={17} /> },
                { p: "favorites" as Page, label: `Избранное${state.favorites.length ? ` · ${state.favorites.length}` : ""}`, icon: <Heart size={17} /> },
                { p: "compare" as Page, label: `Сравнение${state.compare.length ? ` · ${state.compare.length}` : ""}`, icon: <Scale size={17} /> },
                { p: "cart" as Page, label: `Корзина${cartCount ? ` · ${cartCount}` : ""}`, icon: <ShoppingCart size={17} /> },
                { p: "profile" as Page, label: "Личный кабинет", icon: <User size={17} /> },
                { p: "admin" as Page, label: "Демо-админка", icon: <LayoutDashboard size={17} /> },
              ].map((item) => (
                <button
                  key={item.p}
                  onClick={() => go(item.p)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                    page === item.p ? "bg-brand-grad text-white" : "hover:bg-[var(--card)]"
                  }`}
                >
                  {item.icon} {item.label}
                </button>
              ))}
            </div>

            <div className="mt-6 border-t border-[var(--line)] pt-5">
              <p className="mb-3 px-1 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">Категории</p>
              <div className="flex flex-col gap-1">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      navigate({ page: "catalog", category: c.id });
                      setMenuOpen(false);
                    }}
                    className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm hover:bg-[var(--card)]"
                  >
                    <span>{c.emoji}</span> {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-6 text-xs text-[var(--muted)]">
              <p className="font-semibold text-[var(--text)]">{state.brand.phone}</p>
              <p className="mt-1">{state.brand.email}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
