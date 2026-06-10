import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CreditCard,
  Loader2,
  MapPin,
  Smartphone,
  Store,
  Truck,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { formatPrice, productById } from "../data/products";
import { useStore } from "../store";
import { BrandButton } from "../components/ui";

type Step = 0 | 1 | 2;

const DELIVERY_OPTIONS = [
  { id: "courier", icon: <Truck size={18} />, title: "Курьером сегодня", note: "Бесплатно · до 22:00", price: 0 },
  { id: "pickup", icon: <Store size={18} />, title: "Самовывоз", note: "Через час · резерв 48 ч", price: 0 },
  { id: "express", icon: <Zap size={18} />, title: "Экспресс за 2 часа", note: "По городу", price: 490 },
];

const PAYMENT_OPTIONS = [
  { id: "card", icon: <CreditCard size={18} />, title: "Картой онлайн", note: "Visa, Mastercard, МИР" },
  { id: "sbp", icon: <Smartphone size={18} />, title: "СБП", note: "Оплата по QR-коду" },
  { id: "parts", icon: <Banknote size={18} />, title: "Частями", note: "4 платежа, 0%" },
  { id: "cash", icon: <Banknote size={18} />, title: "При получении", note: "Картой или наличными" },
];

export function Checkout() {
  const { state, navigate, placeOrder, cartCount, promoDiscount, cartTotal } = useStore();
  const [step, setStep] = useState<Step>(0);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", comment: "" });
  const [delivery, setDelivery] = useState("courier");
  const [payment, setPayment] = useState("card");
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const items = state.cart
    .map((item) => ({ item, product: productById(item.productId)! }))
    .filter((x) => x.product);

  if (!items.length) {
    navigate({ page: "cart" });
    return null;
  }

  const deliveryPrice = DELIVERY_OPTIONS.find((d) => d.id === delivery)?.price ?? 0;
  const total = cartTotal + deliveryPrice;

  const validateContacts = () => {
    const next: Record<string, boolean> = {
      name: !form.name.trim(),
      phone: form.phone.trim().length < 10,
      address: delivery !== "pickup" && !form.address.trim(),
    };
    setErrors(next);
    return !Object.values(next).some(Boolean);
  };

  const submitOrder = () => {
    setSubmitting(true);
    /* имитация обращения к платёжному шлюзу — реальных платежей нет */
    setTimeout(() => {
      placeOrder({
        id: `TR-${10249 + state.orders.length}`,
        date: new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" }),
        customer: form.name,
        items: items.map(({ item, product }) => ({ name: product.name, qty: item.qty })),
        total,
        status: "new",
      });
    }, 1200);
  };

  const STEPS = ["Контакты и доставка", "Оплата", "Подтверждение"];

  const field = (key: keyof typeof form, label: string, placeholder: string, type = "text") => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => {
          setForm({ ...form, [key]: e.target.value });
          setErrors({ ...errors, [key]: false });
        }}
        placeholder={placeholder}
        className={`h-12 w-full rounded-xl border bg-[var(--card)] px-4 text-sm outline-none transition-colors placeholder:text-[var(--muted)] ${
          errors[key] ? "border-rose-400" : "border-[var(--line-strong)] focus:border-brand"
        }`}
      />
      {errors[key] && <span className="mt-1 block text-xs font-semibold text-rose-400">Заполните это поле</span>}
    </label>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <button onClick={() => navigate({ page: "cart" })} className="mb-6 flex items-center gap-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:text-brand">
        <ArrowLeft size={15} /> Вернуться в корзину
      </button>
      <h1 className="font-display text-3xl font-bold tracking-tight">Оформление заказа</h1>

      {/* шаги */}
      <div className="mt-8 flex items-center gap-2">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-2">
            <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all ${
              i < step ? "bg-emerald-500 text-white" : i === step ? "bg-brand-grad text-white glow-brand" : "border border-[var(--line-strong)] text-[var(--muted)]"
            }`}>
              {i < step ? <Check size={14} /> : i + 1}
            </div>
            <span className={`hidden text-xs font-semibold sm:block ${i === step ? "" : "text-[var(--muted)]"}`}>{label}</span>
            {i < STEPS.length - 1 && <div className={`h-px flex-1 ${i < step ? "bg-emerald-500" : "bg-[var(--line-strong)]"}`} />}
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div className="anim-fade-up rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-8">
          {/* ── Шаг 1: контакты + доставка ───────────────────── */}
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="font-display text-lg font-bold">Контактные данные</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {field("name", "Имя и фамилия *", "Александр Петров")}
                {field("phone", "Телефон *", "+7 900 000-00-00", "tel")}
              </div>
              {field("email", "Email для чека", "you@example.com", "email")}

              <h2 className="font-display pt-2 text-lg font-bold">Способ доставки</h2>
              <div className="grid gap-3 sm:grid-cols-3">
                {DELIVERY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setDelivery(opt.id)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      delivery === opt.id ? "border-[var(--brand)] bg-[var(--card)] glow-brand" : "border-[var(--line)] hover:border-[var(--line-strong)]"
                    }`}
                  >
                    <span className={delivery === opt.id ? "text-brand" : "text-[var(--muted)]"}>{opt.icon}</span>
                    <p className="mt-2 text-sm font-bold">{opt.title}</p>
                    <p className="mt-0.5 text-xs text-[var(--muted)]">{opt.note}</p>
                    <p className="mt-1.5 text-xs font-bold text-brand">{opt.price ? formatPrice(opt.price) : "Бесплатно"}</p>
                  </button>
                ))}
              </div>

              {delivery !== "pickup" ? (
                field("address", "Адрес доставки *", "Улица, дом, квартира")
              ) : (
                <div className="flex items-start gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-sm">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-brand" />
                  <div>
                    <p className="font-bold">Магазин {state.brand.name}</p>
                    <p className="mt-0.5 text-[var(--muted)]">{state.brand.city} · ежедневно 10:00–22:00</p>
                  </div>
                </div>
              )}

              <BrandButton className="w-full sm:w-auto" onClick={() => validateContacts() && setStep(1)}>
                Перейти к оплате <ArrowRight size={15} />
              </BrandButton>
            </div>
          )}

          {/* ── Шаг 2: оплата ────────────────────────────────── */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="font-display text-lg font-bold">Способ оплаты</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {PAYMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setPayment(opt.id)}
                    className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      payment === opt.id ? "border-[var(--brand)] bg-[var(--card)] glow-brand" : "border-[var(--line)] hover:border-[var(--line-strong)]"
                    }`}
                  >
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${payment === opt.id ? "bg-brand-grad text-white" : "bg-[var(--card)] text-[var(--muted)]"}`}>
                      {opt.icon}
                    </span>
                    <span>
                      <p className="text-sm font-bold">{opt.title}</p>
                      <p className="text-xs text-[var(--muted)]">{opt.note}</p>
                    </span>
                  </button>
                ))}
              </div>
              {payment === "parts" && (
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-sm">
                  <p className="font-bold">4 платежа по {formatPrice(Math.ceil(total / 4))}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">Первый — сегодня, далее раз в 2 недели. Без процентов и скрытых комиссий.</p>
                </div>
              )}
              <p className="rounded-2xl bg-amber-500/10 px-4 py-3 text-xs font-semibold text-amber-400">
                Демо-режим: реальные платежи не проводятся, данные карт не запрашиваются.
              </p>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => setStep(0)} className="rounded-2xl border border-[var(--line-strong)] px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
                  <ArrowLeft size={15} className="mr-1.5 inline" /> Назад
                </button>
                <BrandButton onClick={() => setStep(2)}>Проверить заказ <ArrowRight size={15} /></BrandButton>
              </div>
            </div>
          )}

          {/* ── Шаг 3: подтверждение ─────────────────────────── */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="font-display text-lg font-bold">Проверьте данные</h2>
              <dl className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 text-sm">
                {[
                  ["Получатель", `${form.name} · ${form.phone}`],
                  ["Доставка", DELIVERY_OPTIONS.find((d) => d.id === delivery)?.title ?? ""],
                  ["Адрес", delivery === "pickup" ? state.brand.city : form.address],
                  ["Оплата", PAYMENT_OPTIONS.find((p) => p.id === payment)?.title ?? ""],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-6">
                    <dt className="text-[var(--muted)]">{k}</dt>
                    <dd className="text-right font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <label className="block">
                <span className="mb-1.5 block text-sm font-semibold">Комментарий к заказу</span>
                <textarea
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  placeholder="Например: позвоните за 30 минут"
                  rows={2}
                  className="w-full rounded-xl border border-[var(--line-strong)] bg-[var(--card)] px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--muted)] focus:border-brand"
                />
              </label>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => setStep(1)} className="rounded-2xl border border-[var(--line-strong)] px-6 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
                  <ArrowLeft size={15} className="mr-1.5 inline" /> Назад
                </button>
                <BrandButton disabled={submitting} onClick={submitOrder} className="min-w-56">
                  {submitting ? (<><Loader2 size={16} className="animate-spin" /> Оформляем заказ…</>) : (<>Подтвердить заказ · {formatPrice(total)}</>)}
                </BrandButton>
              </div>
            </div>
          )}
        </div>

        {/* сводка заказа */}
        <aside className="h-fit rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 lg:sticky lg:top-24">
          <h2 className="font-display mb-4 text-lg font-bold">Ваш заказ</h2>
          <ul className="space-y-3 text-sm">
            {items.map(({ item, product }) => (
              <li key={item.productId} className="flex justify-between gap-3">
                <span className="text-[var(--muted)]">{product.name} × {item.qty}</span>
                <span className="shrink-0 font-semibold">{formatPrice(product.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="my-4 border-t border-dashed border-[var(--line-strong)]" />
          <div className="space-y-2 text-sm">
            {promoDiscount > 0 && (
              <div className="flex justify-between text-[var(--muted)]">
                <span>Промокод {state.promo}</span>
                <span className="font-semibold text-[var(--success)]">−{formatPrice(promoDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[var(--muted)]">
              <span>Доставка</span>
              <span className="font-semibold">{deliveryPrice ? formatPrice(deliveryPrice) : "Бесплатно"}</span>
            </div>
          </div>
          <div className="mt-4 flex items-end justify-between border-t border-[var(--line)] pt-4">
            <span className="font-semibold">Итого ({cartCount})</span>
            <span className="font-display text-2xl font-bold">{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
