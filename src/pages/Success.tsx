import { ArrowRight, CheckCircle2, PackageCheck, Truck, User } from "lucide-react";
import { formatPrice } from "../data/products";
import { useStore } from "../store";
import { BrandButton, GhostButton } from "../components/ui";

export function Success() {
  const { state, navigate } = useStore();
  const order = state.orders.find((o) => o.id === state.lastOrderId) ?? state.orders[0];

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <div className="anim-fade-up">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/15">
          <CheckCircle2 size={52} className="text-emerald-400" />
        </div>
        <h1 className="font-display mt-7 text-3xl font-bold tracking-tight sm:text-4xl">Заказ оформлен!</h1>
        <p className="mx-auto mt-3 max-w-md text-[var(--muted)]">
          Спасибо за покупку{order?.customer ? `, ${order.customer.split(" ")[0]}` : ""}! Мы уже собираем ваш заказ —
          SMS со статусом придёт в течение 10 минут.
        </p>

        {order && (
          <div className="mt-8 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[var(--line-strong)] pb-4">
              <div>
                <p className="text-xs text-[var(--muted)]">Номер заказа</p>
                <p className="font-display text-xl font-bold text-brand">{order.id}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[var(--muted)]">Сумма</p>
                <p className="font-display text-xl font-bold">{formatPrice(order.total)}</p>
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {order.items.map((item) => (
                <li key={item.name} className="flex justify-between gap-3">
                  <span className="text-[var(--muted)]">{item.name}</span>
                  <span className="shrink-0 font-semibold">× {item.qty}</span>
                </li>
              ))}
            </ul>

            {/* мини-таймлайн */}
            <div className="mt-6 flex items-center gap-1">
              {[
                { icon: <PackageCheck size={15} />, label: "Принят", done: true },
                { icon: <Truck size={15} />, label: "Собирается", done: false },
                { icon: <User size={15} />, label: "У вас", done: false },
              ].map((s, i) => (
                <div key={s.label} className="flex flex-1 items-center gap-1">
                  <div className="flex flex-col items-center gap-1.5">
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full ${s.done ? "bg-brand-grad text-white glow-brand" : "border border-[var(--line-strong)] text-[var(--muted)]"}`}>
                      {s.icon}
                    </span>
                    <span className="text-[10px] font-semibold text-[var(--muted)]">{s.label}</span>
                  </div>
                  {i < 2 && <div className="mb-5 h-px flex-1 bg-[var(--line-strong)]" />}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BrandButton onClick={() => navigate({ page: "profile" })}>Мои заказы <ArrowRight size={15} /></BrandButton>
          <GhostButton onClick={() => navigate({ page: "catalog" })}>Продолжить покупки</GhostButton>
        </div>
      </div>
    </div>
  );
}
