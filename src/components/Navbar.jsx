
import { useEffect, useRef, useState, useCallback } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { IoCartOutline, IoHeartOutline } from "react-icons/io5";
import { HiMenuAlt1, HiX } from "react-icons/hi";
import { FiSun, FiMoon } from "react-icons/fi";
import { useCart } from "../context/CartContext";

const navItems = [
  { key: "home", path: "/" },
  { key: "products", path: "/products" },
  { key: "wishlist", path: "/wishlist" },
  { key: "about", path: "/about" },
  { key: "policyHub", path: "/policyHub" },
  { key: "contact", path: "/contact" },
];

const Navbar = () => {
  const { cartItem = [] } = useCart();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const isArabic = i18n.language.startsWith("ar");

  const [openNav, setOpenNav] = useState(false);
  const [dark, setDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [bar, setBar] = useState({ left: 0, width: 0 });

  const ulRef = useRef(null);
  const liRefs = useRef([]);

  const changeLanguage = useCallback(() => {
    const nextLanguage = isArabic ? "en" : "ar";

    i18n.changeLanguage(nextLanguage);
    localStorage.setItem("language", nextLanguage);
    setOpenNav(false);
  }, [i18n, isArabic]);

  const calcBar = useCallback(() => {
    const idx = navItems.findIndex(
      (item) => item.path === location.pathname
    );

    const li = liRefs.current[idx];

    if (!li || !ulRef.current) return;

    const liRect = li.getBoundingClientRect();
    const ulRect = ulRef.current.getBoundingClientRect();

    setBar({
      left: liRect.left - ulRect.left,
      width: liRect.width,
    });
  }, [location.pathname, i18n.language]);

  useEffect(() => {
    const id = requestAnimationFrame(calcBar);
    return () => cancelAnimationFrame(id);
  }, [calcBar]);

  useEffect(() => {
    window.addEventListener("resize", calcBar);

    return () => window.removeEventListener("resize", calcBar);
  }, [calcBar]);

  useEffect(() => {
    let raf = null;

    const onScroll = () => {
      if (raf) return;

      raf = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const height =
          document.documentElement.scrollHeight - window.innerHeight;

        setScrollPct(height > 0 ? (scrollTop / height) * 100 : 0);
        setScrolled(scrollTop > 20);

        raf = null;
      });
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    setOpenNav(false);
  }, [location.pathname]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    document.body.style.overflow = openNav ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [openNav]);

  const toggleDark = useCallback(
    () => setDark((value) => !value),
    []
  );

  const closeNav = useCallback(
    () => setOpenNav(false),
    []
  );

  const languageLabel = isArabic
    ? t("navbar.english")
    : t("navbar.arabic");

  const darkModeLabel = dark
    ? t("navbar.lightMode")
    : t("navbar.darkMode");

  const cartLabel = `${t("navbar.cart")}${
    cartItem.length > 0
      ? `, ${cartItem.length} ${t("navbar.items")}`
      : ""
  }`;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[999] focus:bg-[#155dfc] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        {t("navbar.skipToContent")}
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 ${
          scrolled
            ? "bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-xl shadow-md"
            : "bg-white dark:bg-[#0a0a0a] shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto h-[64px] px-4 sm:px-6 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={closeNav}
            className="shrink-0 text-[22px] font-extrabold text-[#155dfc] leading-none"
            aria-label={t("navbar.homeAriaLabel")}
          >
            <span className="text-gray-900 dark:text-white font-serif">
              Moataz
            </span>
            Shop
          </Link>

          <nav
            className="hidden lg:block relative"
            style={{ paddingBottom: "12px" }}
            aria-label={t("navbar.mainNavigation")}
          >
            <ul
              ref={ulRef}
              className="flex gap-6 text-sm font-medium"
            >
              {navItems.map((item, idx) => (
                <li
                  key={item.key}
                  ref={(el) => (liRefs.current[idx] = el)}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block whitespace-nowrap hover:text-[#155dfc] transition-colors ${
                        isActive
                          ? "text-[#155dfc] font-semibold"
                          : "text-gray-700 dark:text-gray-200"
                      }`
                    }
                  >
                    {t(`navbar.${item.key}`)}
                  </NavLink>
                </li>
              ))}
            </ul>

            <span
              className="absolute bottom-0 h-[3px] rounded-full bg-[#155dfc] pointer-events-none"
              style={{
                left: 0,
                width: bar.width || 0,
                transform: `translateX(${bar.left || 0}px)`,
                transition: "transform 0.2s ease, width 0.2s ease",
                willChange: "transform",
              }}
            />
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={changeLanguage}
              aria-label={
                isArabic
                  ? t("navbar.switchToEnglish")
                  : t("navbar.switchToArabic")
              }
              className="hidden lg:flex h-10 min-w-10 px-3 items-center justify-center rounded-xl text-sm font-bold text-[#155dfc] bg-[#155dfc]/10 hover:bg-[#155dfc] hover:text-white transition-colors"
            >
              {languageLabel}
            </button>

            <Link
              to="/wishlist"
              aria-label={t("navbar.goToWishlist")}
              className="hidden lg:flex w-10 h-10 items-center justify-center rounded-xl text-gray-600 dark:text-gray-300 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <IoHeartOutline size={20} aria-hidden="true" />
            </Link>

            <Link
              to="/cart"
              aria-label={cartLabel}
              className="hidden lg:flex relative w-10 h-10 items-center justify-center rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <IoCartOutline size={20} aria-hidden="true" />

              {cartItem.length > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 bg-[#155dfc] text-white text-[10px] font-black min-w-[18px] h-[18px] flex items-center justify-center rounded-full px-1"
                  aria-hidden="true"
                >
                  {cartItem.length > 99 ? "99+" : cartItem.length}
                </span>
              )}
            </Link>

            <button
              onClick={toggleDark}
              aria-label={
                dark
                  ? t("navbar.switchToLight")
                  : t("navbar.switchToDark")
              }
              className="hidden lg:flex w-10 h-10 items-center justify-center rounded-xl bg-[#155dfc]/10 hover:bg-[#155dfc] text-[#155dfc] hover:text-white transition-colors"
            >
              {dark ? (
                <FiSun size={16} aria-hidden="true" />
              ) : (
                <FiMoon size={16} aria-hidden="true" />
              )}
            </button>

            <button
              onClick={() => setOpenNav((value) => !value)}
              aria-label={
                openNav
                  ? t("navbar.closeMenu")
                  : t("navbar.openMenu")
              }
              aria-expanded={openNav}
              aria-controls="mobile-nav"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {openNav ? (
                <HiX size={22} aria-hidden="true" />
              ) : (
                <HiMenuAlt1 size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          className="h-[2px] bg-gray-100 dark:bg-gray-800 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="h-full w-full bg-[#155dfc] origin-left"
            style={{
              transform: `scaleX(${scrollPct / 100})`,
              transition: "none",
            }}
          />
        </div>
      </header>

      <div className="h-[66px]" aria-hidden="true" />

      <div
        onClick={closeNav}
        aria-hidden="true"
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-[2px] lg:hidden ${
          openNav
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ transition: "opacity 0.25s" }}
      />

      <aside
        id="mobile-nav"
        aria-label={t("navbar.mobileNavigation")}
        aria-hidden={!openNav}
        className={`fixed top-0 h-screen z-[70] w-[78%] max-w-[300px] bg-white dark:bg-[#0f0f0f] flex flex-col shadow-2xl lg:hidden ${
          isArabic ? "left-0" : "right-0"
        }`}
        style={{
          transform: openNav
            ? "translateX(0)"
            : isArabic
              ? "translateX(-100%)"
              : "translateX(100%)",
          transition: "transform 0.28s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div className="flex items-center justify-between px-5 h-[64px] border-b border-gray-100 dark:border-gray-800 shrink-0">
          <Link
            to="/"
            onClick={closeNav}
            className="text-xl font-extrabold text-[#155dfc] leading-none"
            aria-label={t("navbar.homeAriaLabel")}
          >
            <span className="text-gray-900 dark:text-white font-serif">
              Nova
            </span>
            Shop
          </Link>

          <button
            onClick={closeNav}
            aria-label={t("navbar.closeMenu")}
            className="w-9 h-9 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-[#155dfc] hover:text-white transition-colors"
          >
            <HiX size={18} aria-hidden="true" />
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto px-4 py-4 space-y-1"
          aria-label={t("navbar.mobileMenu")}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              onClick={closeNav}
              className={({ isActive }) =>
                `flex items-center w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#155dfc] text-white"
                    : "text-gray-700 dark:text-gray-200 hover:bg-[#155dfc]/10 hover:text-[#155dfc]"
                }`
              }
            >
              {t(`navbar.${item.key}`)}
            </NavLink>
          ))}

          <div className="pt-3 mt-2 border-t border-gray-100 dark:border-gray-800 space-y-2">
            <button
              onClick={changeLanguage}
              aria-label={
                isArabic
                  ? t("navbar.switchToEnglish")
                  : t("navbar.switchToArabic")
              }
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#155dfc]/10 text-[#155dfc] font-bold text-sm hover:bg-[#155dfc] hover:text-white transition-colors"
            >
              {languageLabel}
            </button>

            <Link
              to="/cart"
              onClick={closeNav}
              aria-label={cartLabel}
              className="flex items-center justify-between w-full px-4 py-3 rounded-xl border-2 border-[#155dfc] text-[#155dfc] font-semibold text-sm hover:bg-[#155dfc] hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <IoCartOutline size={18} aria-hidden="true" />
                {t("navbar.cart")}
              </span>

              {cartItem.length > 0 && (
                <span
                  className="bg-[#155dfc] text-white text-xs font-black px-2 py-0.5 rounded-full"
                  aria-hidden="true"
                >
                  {cartItem.length > 99 ? "99+" : cartItem.length}
                </span>
              )}
            </Link>

            <Link
              to="/wishlist"
              onClick={closeNav}
              aria-label={t("navbar.goToWishlist")}
              className="flex items-center gap-2 w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 text-sm font-medium hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 hover:border-red-300 transition-colors"
            >
              <IoHeartOutline size={16} aria-hidden="true" />
              {t("navbar.wishlist")}
            </Link>

            <button
              onClick={toggleDark}
              aria-label={
                dark
                  ? t("navbar.switchToLight")
                  : t("navbar.switchToDark")
              }
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              {dark ? (
                <FiSun size={16} aria-hidden="true" />
              ) : (
                <FiMoon size={16} aria-hidden="true" />
              )}

              {darkModeLabel}
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
