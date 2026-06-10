import { ArrowRight, Scale, ShoppingCart, X } from "lucide-react";
import { useMemo, useState } from "react";
import { formatPrice, productById } from "../data/products";
import { useStore } from "../store";
import { ProductVisual } from "../components/ProductVisual";
import { BrandButton, EmptyState, Stars } from "../components/ui";

export function Compare() {
  const { state, navigate, addToCart, toggleCompare } = useStore();
  const [diffOnly, setDiffOnly] = useState(false);
  const products = state.compare.map(productById).filter((p) => !!p);

  /* объединение всех ключей характеристик + базовые строки */
  const rows = useMemo(() => {
    const specKeys = [...new Set(products.flatMap((p) => Object.keys(p.specs)))];
    const base: { key: string; values: string[] }[] = [
      { key: "Цена", values: products.map((p) => formatPrice(p.price)) },
      { key: "Рейтинг", values: products.map((p) => `★ ${p.rating} (${p.reviewsCount})`) },
      { key: "Бренд", values: products.map((p) => p.brand) },
      { key: "Наличие", values: products.map((p) => (p.inStock ? "В наличии" : "Под заказ")) },
    ];
    const specs = specKeys.map((key) => ({
      key: key.replaceAll("_", " "),
      values: products.map((p) => p.specs[key] ?? "—"),
    }));
    const all = [...base, ...specs].map((row) => ({
      ...row,
      differs: new Set(row.values).size > 1,
    }));
    return diffOnly ? all.filter((r) => r.differs) : all;
  }, [products, diffOnly]);

  if (!products.length) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="font-display mb-8 text-3xl font-bold tracking-tight">Сравнение товаров</h1>
        <EmptyState
          icon={<Scale size={32} />}
          title="Нечего сравнивать"
          subtitle="Добавьте 2–4 товара кнопкой с весами на карточке — и мы наглядно покажем разницу в характеристиках."
          action={<BrandButton onClick={() => navigate({ page: "catalog" })}>Выбрать товары <ArrowRight size={15} /></BrandButton>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Сравнение товаров</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">{products.length} из 4 возможных · различия подсвечены</p>
        </div>
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold">
          Только различия
          <button
            role="switch"
            aria-checked={diffOnly}
            onClick={() => setDiffOnly(!diffOnly)}
            className={`relative h-6 w-11 rounded-full transition-colors ${diffOnly ? "bg-brand-grad" : "bg-[var(--line-strong)]"}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${diffOnly ? "left-[1.4rem]" : "left-0.5"}`} />
          </button>
        </label>
      </div>

      <div className="no-scrollbar mt-8 overflow-x-auto">
        <table className="w-full min-w-[640px] border-separate border-spacing-0">
          {/* шапка с товарами */}
          <thead>
            <tr>
              <th className="w-44 min-w-44" />
              {products.map((p) => (
                <th key={p.id} className="min-w-52 px-2 pb-4 align-top font-normal">
                  <div className="relative rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-3 text-left">
                    <button
                      aria-label="Убрать из сравнения"
                      onClick={() => toggleCompare(p.id)}
                      className="absolute right-2.5 top-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-lg bg-black/35 text-white/85 backdrop-blur-md transition-all hover:bg-rose-500"
                    >
                      <X size={14} />
                    </button>
                    <button onClick={() => navigate({ page: "product", productId: p.id })} className="block w-full overflow-hidden rounded-2xl">
                      <ProductVisual product={p} className="h-32 w-full" iconSize={42} />
                    </button>
                    <button
                      onClick={() => navigate({ page: "product", productId: p.id })}
                      className="font-display mt-3 block text-left text-sm font-bold leading-snug transition-colors hover:text-brand"
                    >
                      {p.name}
                    </button>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--muted)]">
                      <Stars rating={p.rating} size={11} /> {p.rating}
                    </div>
                    <p className="font-display mt-2 font-bold">{formatPrice(p.price)}</p>
                    <button
                      disabled={!p.inStock}
                      onClick={() => addToCart(p.id)}
                      className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-grad py-2 text-xs font-semibold text-white transition-all hover:brightness-110 disabled:opacity-40"
                    >
                      <ShoppingCart size={13} /> В корзину
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.key}>
                <td className={`sticky left-0 border-t border-[var(--line)] bg-[var(--bg)] py-3.5 pr-4 text-sm font-semibold text-[var(--muted)] ${i === 0 ? "border-t-0" : ""}`}>
                  {row.key}
                </td>
                {row.values.map((value, j) => (
                  <td
                    key={j}
                    className={`border-t border-[var(--line)] px-4 py-3.5 text-sm ${i === 0 ? "border-t-0" : ""} ${
                      row.differs ? "font-semibold text-brand" : "text-[var(--text)]"
                    }`}
                  >
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {products.length < 4 && (
        <button
          onClick={() => navigate({ page: "catalog" })}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--line-strong)] py-4 text-sm font-semibold text-[var(--muted)] transition-colors hover:border-brand hover:text-brand"
        >
          + Добавить ещё товар к сравнению
        </button>
      )}
    </div>
  );
}
