import { Check, Heart, Info, Scale, ShoppingCart, X } from "lucide-react";
import { useStore } from "../store";
import type { Toast } from "../types";

const ICONS: Record<Toast["kind"], React.ReactNode> = {
  cart: <ShoppingCart size={16} />,
  heart: <Heart size={16} className="fill-current" />,
  compare: <Scale size={16} />,
  ok: <Check size={16} />,
  info: <Info size={16} />,
};

export function Toasts() {
  const { state, dismissToast, navigate } = useStore();
  if (!state.toasts.length) return null;

  return (
    <div className="pointer-events-none fixed bottom-20 right-4 z-50 flex flex-col gap-2 sm:bottom-6">
      {state.toasts.map((toast) => (
        <div
          key={toast.id}
          className="anim-toast pointer-events-auto flex w-80 max-w-[calc(100vw-2rem)] items-center gap-3 rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] p-3.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.6)]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-grad text-white">
            {ICONS[toast.kind]}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold">{toast.title}</p>
            {toast.subtitle && (
              <p className="truncate text-xs text-[var(--muted)]">{toast.subtitle}</p>
            )}
          </div>
          {toast.kind === "cart" && (
            <button
              onClick={() => {
                dismissToast(toast.id);
                navigate({ page: "cart" });
              }}
              className="shrink-0 text-xs font-bold text-brand hover:underline"
            >
              В корзину
            </button>
          )}
          <button
            aria-label="Закрыть"
            onClick={() => dismissToast(toast.id)}
            className="shrink-0 text-[var(--muted)] transition-colors hover:text-[var(--text)]"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
