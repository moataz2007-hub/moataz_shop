
import { memo } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const useCases = [
  {
    key: "gaming",
    color: "from-[#155dfc] to-[#ff9a6b]",
    path: "/products",
  },
  {
    key: "office",
    color: "from-[#155dfc] to-[#5de0c0]",
    path: "/products",
  },
  {
    key: "students",
    color: "from-[#667eea] to-[#764ba2]",
    path: "/products",
  },
  {
    key: "home",
    color: "from-[#f7971e] to-[#ffd200]",
    path: "/products",
  },
];

const UseCaseSection = memo(() => {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="usecase-heading"
      className="bg-[#efeeea] dark:bg-[#080d10] py-16"
    >
      <div className="px-4 mx-auto max-w-7xl">
        <h2
          id="usecase-heading"
          className="mb-12 text-3xl font-extrabold md:text-4xl text-center text-black dark:text-white"
        >
          {t("useCases.heading")}{" "}
          <span className="text-[#155dfc]">
            {t("useCases.highlight")}
          </span>
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map((item) => (
            <Link
              key={item.key}
              to={item.path}
              aria-label={t(`useCases.items.${item.key}.ariaLabel`, {
                title: t(`useCases.items.${item.key}.title`),
                description: t(`useCases.items.${item.key}.description`),
              })}
              className="relative rounded-3xl p-6 text-left bg-white dark:bg-[#0f141a] border border-black/10 dark:border-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group"
            >
              <div
                className={`h-1 w-14 rounded-full mb-5 bg-gradient-to-r ${item.color} transition-all duration-300 group-hover:w-24`}
                aria-hidden="true"
              />

              <h3 className="text-lg font-semibold text-black dark:text-white">
                {t(`useCases.items.${item.key}.title`)}
              </h3>

              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {t(`useCases.items.${item.key}.description`)}
              </p>

              <span
                className="inline-block mt-4 text-sm font-semibold text-[#155dfc]"
                aria-hidden="true"
              >
                {t("useCases.explore")} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
});

UseCaseSection.displayName = "UseCaseSection";

export default UseCaseSection;
