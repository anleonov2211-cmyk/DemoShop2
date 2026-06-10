import { Heart, House, LayoutGrid, ShoppingCart, User } from "lucide-react";
import { useStore } from "../store";
import type { Page } from "../types";

/* нижняя навигация для мобильной версии */
export function BottomNav() {
  const { state, navigate, cartCount } = useStore();
  const page = state.route.page;

  const items: { p: Page; label: string; icon: React.ReactNode; count?: number }[] = [
    { p: "home", label: "Главная", icon: <House size={20} /> },
    { p: "catalog", label: "Каталог", icon: <LayoutGrid size={20} /> },
    { p: "cart", label: "Корзина", icon: <ShoppingCart size={20} />, count: cartCount },
    { p: "favorites", label: "Избранное", icon: <Heart size={20} />, count: state.favorites.length },
    { p: "profile", label: "Профиль", icon: <User size={20} /> },
  ];

  return (
    <nav className="glass fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] pb-[env(safe-area-inset-bottom)] sm:hidden">
      <div className="flex items-stretch justify-around">
        {items.map((item) => {
          const active = page === item.p;
          return (
            <button
              key={item.p}
              onClick={() => navigate({ page: item.p })}
              className={`relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[10px] font-semibold transition-colors ${
                active ? "text-brand" : "text-[var(--muted)]"
              }`}
            >
              <span className="relative">
                {item.icon}
                {!!item.count && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white">
                    {item.count > 9 ? "9+" : item.count}
                  </span>
                )}
              </span>
              {item.label}
              {active && <span className="absolute -top-px h-0.5 w-8 rounded-full bg-brand-grad" />}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
