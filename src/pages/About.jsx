
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useSEO from "../hooks/useSEO";

const About = () => {
  const { t } = useTranslation();

  const stats = [
    { value: "10K+", label: t("about.stats.products") },
    { value: "50K+", label: t("about.stats.customers") },
    { value: "4.9", label: t("about.stats.rating") },
  ];

  const whyUs = [
    t("about.whyUs.quality"),
    t("about.whyUs.shipping"),
    t("about.whyUs.support"),
    t("about.whyUs.returns"),
  ];

  useSEO({
    title: t("about.seoTitle"),
    description: t("about.seoDescription"),
  });

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 dark:from-[#111] dark:to-[#1a1a1a] py-12 px-4 sm:px-6 lg:px-16"
      style={{ animation: "fadeUp 0.4s ease-out both" }}
    >
      <div className="max-w-6xl mx-auto bg-white/80 dark:bg-black/50 rounded-3xl border border-gray-200 dark:border-white/10 shadow-xl p-6 sm:p-10 space-y-8">

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-center text-gray-900 dark:text-white">
          {t("about.title")}{" "}
          <span className="text-[#155dfc]">NovaShop</span>
        </h1>

        {/* Intro */}
        <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300 text-center max-w-2xl mx-auto leading-relaxed">
          {t("about.introBefore")}{" "}
          <span className="font-semibold text-[#155dfc]">NovaShop</span>
          {" "}{t("about.introAfter")}
        </p>

        {/* Mission + Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              title: t("about.mission.title"),
              text: t("about.mission.text"),
            },
            {
              title: t("about.vision.title"),
              text: t("about.vision.text"),
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-800"
            >
              <h2 className="text-xl font-bold text-[#155dfc] mb-3">
                {item.title}
              </h2>
              <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Why choose us */}
        <div className="p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-gray-800">
          <h2 className="text-xl font-bold text-[#155dfc] mb-4">
            {t("about.whyChoose")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {whyUs.map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-[#155dfc] shrink-0" />
                <span className="text-sm sm:text-base text-gray-700 dark:text-gray-300">
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <dl className="grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="text-center p-2 rounded-2xl bg-[#155dfc]/5 dark:bg-[#155dfc]/10 border border-[#155dfc]/20"
            >
              <dd className="text-xl sm:text-3xl font-extrabold text-[#155dfc]">
                {s.value}
              </dd>
              <dt className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>

        {/* CTA */}
        <div className="text-center pt-2">
          <h3 className="text-xl sm:text-2xl font-bold text-[#155dfc] mb-2">
            {t("about.ctaTitle")}
          </h3>

          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            {t("about.ctaDescription")}
          </p>

          <Link
            to="/products"
            className="inline-block px-8 py-3 rounded-xl font-semibold text-white bg-[#155dfc] hover:bg-[#1249d4] shadow-lg shadow-[#155dfc]/25"
          >
            {t("about.ctaButton")} 🚀
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default About;
