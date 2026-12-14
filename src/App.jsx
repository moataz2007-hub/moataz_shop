
/* eslint-disable react-hooks/exhaustive-deps */
import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useTranslation } from "react-i18next";

import { useCart } from "./context/CartContext";

const Home = lazy(() => import("./pages/Home"));
const Products = lazy(() => import("./pages/Products"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Cart = lazy(() => import("./pages/Cart"));
const SingleProduct = lazy(() => import("./pages/SingleProduct"));
const CategoryProduct = lazy(() => import("./pages/CategoryProduct"));
const PolicyHub = lazy(() => import("./pages/PolicyHub"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const NotFound = lazy(() => import("./pages/NotFound"));

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Page Loader
const PageLoader = () => (
  <div
    className="flex items-center justify-center min-h-screen bg-white dark:bg-[#0f0f0f]"
    role="status"
    aria-label="Loading page"
  >
    <div className="text-center">
      <div
        className="w-12 h-12 border-4 border-gray-200 border-t-[#155dfc] rounded-full animate-spin mx-auto mb-3"
        aria-hidden="true"
      />
      <p className="text-gray-600 dark:text-gray-400 text-sm">
        Loading...
      </p>
    </div>
  </div>
);

// Scroll Restorer
const ScrollRestorer = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// App Content
const AppContent = () => {
  const { cartItem, setCartItem } = useCart();
  const { i18n } = useTranslation();

  // Update language and page direction
  useEffect(() => {
    const language = i18n.resolvedLanguage || i18n.language;
    const isArabic = language === "ar";

    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [i18n.language]);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("cartItem");

      if (stored) {
        setCartItem(JSON.parse(stored));
      }
    } catch {
      localStorage.removeItem("cartItem");
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem("cartItem", JSON.stringify(cartItem));
  }, [cartItem]);

  return (
    <>
      <ScrollRestorer />

      <Navbar />

      <main id="main-content">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/products" element={<Products />} />

            <Route path="/products/:id" element={<SingleProduct />} />

            <Route
              path="/category/:category"
              element={<CategoryProduct />}
            />

            <Route path="/about" element={<About />} />

            <Route path="/contact" element={<Contact />} />

            <Route path="/policyHub" element={<PolicyHub />} />

            <Route path="/wishlist" element={<Wishlist />} />

            <Route path="/cart" element={<Cart />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  );
};

// Root App
const App = () => (
  <BrowserRouter>
    <AppContent />
  </BrowserRouter>
);

export default App;
