import { Star } from "lucide-react";
import type { ReactNode } from "react";

/* ── Рейтинг звёздами ─────────────────────────────────────────── */
export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-[var(--line-strong)]"
          }
        />
      ))}
    </span>
  );
}

/* ── Цветные чипы статусов / бейджи ───────────────────────────── */
const TONES = {
  ok: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  info: "bg-sky-500/15 text-sky-400 border-sky-500/25",
  warn: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  danger: "bg-rose-500/15 text-rose-400 border-rose-500/25",
  muted: "bg-slate-500/15 text-[var(--muted)] border-slate-500/25",
  brand: "border-transparent text-white bg-brand-grad",
} as const;

export function Chip({
  tone = "muted",
  children,
  className = "",
}: {
  tone?: keyof typeof TONES;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/* ── Заголовок секции ─────────────────────────────────────────── */
export function SectionHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-[var(--muted)]">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/* ── Красивое пустое состояние ────────────────────────────────── */
export function EmptyState({
  icon,
  title,
  subtitle,
  action,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  action?: ReactNode;
}) {
  return (
    <div className="anim-fade-up flex flex-col items-center justify-center rounded-3xl border border-dashed border-[var(--line-strong)] px-6 py-20 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-grad text-white glow-brand">
        {icon}
      </div>
      <h3 className="font-display text-xl font-bold">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-[var(--muted)]">{subtitle}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* ── Кнопки ───────────────────────────────────────────────────── */
export function BrandButton({
  children,
  onClick,
  className = "",
  disabled,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-grad px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 active:scale-[0.98] glow-brand disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 ${className}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  onClick,
  className = "",
  active = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
        active
          ? "border-brand text-brand"
          : "border-[var(--line-strong)] text-[var(--text)] hover:border-brand hover:text-brand"
      } ${className}`}
    >
      {children}
    </button>
  );
}
