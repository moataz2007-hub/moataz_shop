
import { memo } from "react";
import { Link } from "react-router-dom";
import { HiArrowRight, HiArrowLeft } from "react-icons/hi2";
import { useTranslation } from "react-i18next";
import Banner2 from "../../assets/Banner2.avif";

const MidBanner = memo(() => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith("ar");

  return (
    <section
      aria-label={t("midBanner.ariaLabel")}
      className="bg-[#eae4d5] dark:bg-[#060509] py-20 px-4"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-3xl grid grid-cols-1 lg:grid-cols-2 bg-white dark:bg-[#0b0f14] shadow-2xl">

          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
            <span className="inline-block w-fit mb-4 px-4 py-1 text-xs font-semibold tracking-widest rounded-full bg-[#155dfc]/10 text-[#155dfc]">
              {t("midBanner.badge")}
            </span>

            <h2 className="text-3xl font-extrabold leading-tight text-black sm:text-4xl lg:text-5xl dark:text-white">
              {t("midBanner.title")}
              <span className="block text-[#155dfc]">
                {t("midBanner.highlight")}
              </span>
            </h2>

            <p className="max-w-md mt-5 text-sm text-gray-600 sm:text-base dark:text-gray-400">
              {t("midBanner.description")}
            </p>

            <Link
              to="/products"
              aria-label={t("midBanner.exploreAriaLabel")}
              className="mt-8 w-fit flex items-center gap-2 bg-[#155dfc] text-white font-semibold px-6 py-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-2xl"
            >
              {t("midBanner.button")}
              {isArabic ? (
                <HiArrowLeft aria-hidden="true" />
              ) : (
                <HiArrowRight aria-hidden="true" />
              )}
            </Link>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative" style={{ minHeight: "320px" }}>
            <img
              src={Banner2}
              alt={t("midBanner.imageAlt")}
              loading="lazy"
              width="600"
              height="400"
              decoding="async"
              className="absolute inset-0 object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
});

MidBanner.displayName = "MidBanner";

export default MidBanner;
