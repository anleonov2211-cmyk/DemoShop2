import { ChevronDown, RotateCcw, SearchX, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { BRANDS, CATEGORIES, PRODUCTS, categoryName, discountPercent } from "../data/products";
import { useStore } from "../store";
import { ProductCard } from "../components/ProductCard";
import { BrandButton, EmptyState } from "../components/ui";
import type { Category } from "../types";

type SortKey = "popular" | "price-asc" | "price-desc" | "discount" | "new" | "rating";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "popular", label: "По популярности" },
  { key: "price-asc", label: "Сначала дешевле" },
  { key: "price-desc", label: "Сначала дороже" },
  { key: "discount", label: "По размеру скидки" },
  { key: "new", label: "Сначала новинки" },
  { key: "rating", label: "По рейтингу" },
];

const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));

export function Catalog() {
  const { state, navigate, setSearch } = useStore();
  const [category, setCategory] = useState<Category | null>(state.route.category ?? null);
  const [brands, setBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("popular");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  /* переход из меню/футера с выбранной категорией */
  useEffect(() => {
    if (state.route.category !== undefined) setCategory(state.route.category ?? null);
  }, [state.route.category]);

  /* лёгкая имитация загрузки для живости интерфейса */
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(t);
  }, [category, brands, maxPrice, minRating, inStockOnly, sort, state.search]);

  const filtered = useMemo(() => {
    const query = state.search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category && p.category !== category) return false;
      if (brands.length && !brands.includes(p.brand)) return false;
      if (p.price > maxPrice) return false;
      if (p.rating < minRating) return false;
      if (inStockOnly && !p.inStock) return false;
      if (query && !`${p.name} ${p.brand} ${categoryName(p.category)}`.toLowerCase().includes(query)) return false;
      return true;
    });
    const sorters: Record<SortKey, (a: typeof list[0], b: typeof list[0]) => number> = {
      popular: (a, b) => b.popularity - a.popularity,
      "price-asc": (a, b) => a.price - b.price,
      "price-desc": (a, b) => b.price - a.price,
      discount: (a, b) => discountPercent(b) - discountPercent(a),
      new: (a, b) => Number(b.isNew ?? false) - Number(a.isNew ?? false) || b.popularity - a.popularity,
      rating: (a, b) => b.rating - a.rating,
    };
    return [...list].sort(sorters[sort]);
  }, [category, brands, maxPrice, minRating, inStockOnly, sort, state.search]);

  const activeFilterCount =
    (category ? 1 : 0) + brands.length + (maxPrice < MAX_PRICE ? 1 : 0) + (minRating > 0 ? 1 : 0) + (inStockOnly ? 1 : 0);

  const resetFilters = () => {
    setCategory(null);
    setBrands([]);
    setMaxPrice(MAX_PRICE);
    setMinRating(0);
    setInStockOnly(false);
    setSearch("");
  };

  const filterPanel = (
    <div className="space-y-7">
      {/* бренд */}
      <div>
        <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Бренд</h4>
        <div className="flex flex-wrap gap-2">
          {BRANDS.map((b) => {
            const active = brands.includes(b);
            return (
              <button
                key={b}
                onClick={() => setBrands(active ? brands.filter((x) => x !== b) : [...brands, b])}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "border-transparent bg-brand-grad text-white"
                    : "border-[var(--line-strong)] text-[var(--muted)] hover:border-brand hover:text-brand"
                }`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </div>

      {/* цена */}
      <div>
        <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
          Цена до: <span className="text-brand">{new Intl.NumberFormat("ru-RU").format(maxPrice)} ₽</span>
        </h4>
        <input
          type="range"
          min={5000}
          max={MAX_PRICE}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(+e.target.value)}
          className="w-full accent-[var(--brand)]"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[var(--muted)]">
          <span>5 000 ₽</span>
          <span>{new Intl.NumberFormat("ru-RU").format(MAX_PRICE)} ₽</span>
        </div>
      </div>

      {/* рейтинг */}
      <div>
        <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Рейтинг</h4>
        <div className="flex gap-2">
          {[0, 4, 4.5, 4.8].map((r) => (
            <button
              key={r}
              onClick={() => setMinRating(r)}
              className={`flex-1 rounded-xl border px-2 py-2 text-xs font-semibold transition-all ${
                minRating === r
                  ? "border-transparent bg-brand-grad text-white"
                  : "border-[var(--line-strong)] text-[var(--muted)] hover:border-brand"
              }`}
            >
              {r === 0 ? "Любой" : `★ ${r}+`}
            </button>
          ))}
        </div>
      </div>

      {/* наличие */}
      <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--card)] px-4 py-3">
        <span className="text-sm font-semibold">Только в наличии</span>
        <button
          role="switch"
          aria-checked={inStockOnly}
          onClick={() => setInStockOnly(!inStockOnly)}
          className={`relative h-6 w-11 rounded-full transition-colors ${inStockOnly ? "bg-brand-grad" : "bg-[var(--line-strong)]"}`}
        >
          <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${inStockOnly ? "left-[1.4rem]" : "left-0.5"}`} />
        </button>
      </label>

      {activeFilterCount > 0 && (
        <button onClick={resetFilters} className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--line-strong)] py-2.5 text-sm font-semibold text-[var(--muted)] transition-colors hover:border-brand hover:text-brand">
          <RotateCcw size={14} /> Сбросить фильтры ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* заголовок + сортировка */}
      <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <nav className="text-xs text-[var(--muted)]">
            <button onClick={() => navigate({ page: "home" })} className="hover:text-brand">Главная</button>
            <span className="mx-1.5">/</span>
            <span className="text-[var(--text)]">Каталог</span>
            {category && (<><span className="mx-1.5">/</span><span className="text-[var(--text)]">{categoryName(category)}</span></>)}
          </nav>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight">
            {category ? categoryName(category) : "Каталог техники"}
          </h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {loading ? "Подбираем товары…" : `Найдено товаров: ${filtered.length}`}
            {state.search && ` · по запросу «${state.search}»`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFiltersOpen(true)}
            className="flex items-center gap-2 rounded-xl border border-[var(--line-strong)] px-4 py-2.5 text-sm font-semibold lg:hidden"
          >
            <SlidersHorizontal size={15} /> Фильтры
            {activeFilterCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-grad text-[10px] text-white">{activeFilterCount}</span>
            )}
          </button>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="h-10 appearance-none rounded-xl border border-[var(--line-strong)] bg-[var(--card)] pl-4 pr-9 text-sm font-semibold outline-none focus:border-brand"
            >
              {SORT_OPTIONS.map((o) => <option key={o.key} value={o.key}>{o.label}</option>)}
            </select>
            <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
          </div>
        </div>
      </div>

      {/* категории-чипы */}
      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setCategory(null)}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
            !category ? "bg-brand-grad text-white glow-brand" : "border border-[var(--line-strong)] text-[var(--muted)] hover:border-brand hover:text-brand"
          }`}
        >
          Все товары
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(category === c.id ? null : c.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
              category === c.id ? "bg-brand-grad text-white glow-brand" : "border border-[var(--line-strong)] text-[var(--muted)] hover:border-brand hover:text-brand"
            }`}
          >
            {c.emoji} {c.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* сайдбар фильтров (desktop) */}
        <aside className="hidden h-fit rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 lg:sticky lg:top-24 lg:block">
          <h3 className="font-display mb-5 flex items-center gap-2 font-bold"><SlidersHorizontal size={16} /> Фильтры</h3>
          {filterPanel}
        </aside>

        {/* сетка товаров */}
        <div>
          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-[420px] animate-pulse rounded-3xl border border-[var(--line)] bg-[var(--card)]" />
              ))}
            </div>
          ) : filtered.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <EmptyState
              icon={<SearchX size={32} />}
              title="Ничего не нашлось"
              subtitle="Попробуйте смягчить фильтры или изменить поисковый запрос — у нас точно есть то, что вам нужно."
              action={<BrandButton onClick={resetFilters}><RotateCcw size={15} /> Сбросить фильтры</BrandButton>}
            />
          )}
        </div>
      </div>

      {/* мобильный drawer фильтров */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="anim-fade-in absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setFiltersOpen(false)} />
          <div className="anim-fade-up absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-[var(--line)] bg-[var(--surface)] p-6 pb-10">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Фильтры</h3>
              <button aria-label="Закрыть" onClick={() => setFiltersOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--muted)] hover:bg-[var(--card)]">
                <X size={18} />
              </button>
            </div>
            {filterPanel}
            <BrandButton className="mt-6 w-full" onClick={() => setFiltersOpen(false)}>
              Показать {filtered.length} товаров
            </BrandButton>
          </div>
        </div>
      )}
    </div>
  );
}
