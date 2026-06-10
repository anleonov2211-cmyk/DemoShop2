import { ArrowRight, Heart, ShoppingCart } from "lucide-react";
import { productById } from "../data/products";
import { useStore } from "../store";
import { ProductCard } from "../components/ProductCard";
import { BrandButton, EmptyState, GhostButton } from "../components/ui";

export function Favorites() {
  const { state, navigate, addToCart } = useStore();
  const products = state.favorites.map(productById).filter((p) => !!p);

  const addAllToCart = () => {
    products.filter((p) => p.inStock).forEach((p) => addToCart(p.id, { silent: true }));
    navigate({ page: "cart" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">Избранное</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {products.length ? `Сохранено товаров: ${products.length}` : "Здесь живут товары, которые вам понравились"}
          </p>
        </div>
        {products.some((p) => p.inStock) && (
          <GhostButton onClick={addAllToCart}>
            <ShoppingCart size={15} /> Всё в корзину
          </GhostButton>
        )}
      </div>

      <div className="mt-8">
        {products.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <EmptyState
            icon={<Heart size={32} />}
            title="В избранном пусто"
            subtitle="Нажимайте на сердечко у товаров, чтобы вернуться к ним позже — список сохранится."
            action={<BrandButton onClick={() => navigate({ page: "catalog" })}>За покупками <ArrowRight size={15} /></BrandButton>}
          />
        )}
      </div>
    </div>
  );
}
