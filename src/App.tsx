import { useStore } from "./store";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { BottomNav } from "./components/BottomNav";
import { Toasts } from "./components/Toasts";
import { Home } from "./pages/Home";
import { Catalog } from "./pages/Catalog";
import { ProductPage } from "./pages/Product";
import { Cart } from "./pages/Cart";
import { Checkout } from "./pages/Checkout";
import { Success } from "./pages/Success";
import { Favorites } from "./pages/Favorites";
import { Compare } from "./pages/Compare";
import { Profile } from "./pages/Profile";
import { Admin } from "./pages/Admin";
import type { Page } from "./types";

const PAGES: Record<Page, React.ComponentType> = {
  home: Home,
  catalog: Catalog,
  product: ProductPage,
  cart: Cart,
  checkout: Checkout,
  success: Success,
  favorites: Favorites,
  compare: Compare,
  profile: Profile,
  admin: Admin,
};

export default function App() {
  const { state } = useStore();
  const CurrentPage = PAGES[state.route.page] ?? Home;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 pb-20 sm:pb-0">
        <CurrentPage />
      </main>
      <Footer />
      <BottomNav />
      <Toasts />
    </div>
  );
}
