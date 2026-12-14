
import { memo } from "react";
import { useTranslation } from "react-i18next";
import { Truck, Lock, RotateCcw, Clock } from "lucide-react";

const features = [
  { icon: Truck, key: "shipping" },
  { icon: Lock, key: "payment" },
  { icon: RotateCcw, key: "returns" },
  { icon: Clock, key: "support" },
];

const Features = memo(() => {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="features-heading"
      className="bg-[#efeeea] dark:bg-[#080d10] py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8"
    >
      <h2
        id="features-heading"
        className="mb-8 sm:mb-10 md:mb-12 text-3xl font-extrabold md:text-4xl text-center text-black dark:text-white px-4"
      >
        {t("features.title")}{" "}
        <span className="text-[#155dfc]">
          {t("features.highlight")}
        </span>
      </h2>

      <div className="max-w-7xl mx-auto rounded-2xl sm:rounded-3xl bg-[#7daaf41d] p-6 sm:p-8 md:p-10 lg:p-12 xl:p-[50px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.key}
                className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 border border-[#155dfc] transition-all duration-300 bg-transparent rounded-xl sm:rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 hover:scale-105"
              >
                <div className="flex-shrink-0 h-10 w-10 sm:h-12 sm:w-12 rounded-lg sm:rounded-xl bg-[#155dfc]/10 flex items-center justify-center transition-transform duration-300 hover:scale-110">
                  <Icon
                    className="h-5 w-5 sm:h-6 sm:w-6 text-[#155dfc]"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm sm:text-base font-semibold text-black dark:text-[#d6fff1]">
                    {t(`features.items.${feature.key}.title`)}
                  </p>

                  <p className="mt-0.5 sm:mt-1 text-xs sm:text-sm text-gray-600 dark:text-[#7eaccb] line-clamp-2">
                    {t(`features.items.${feature.key}.description`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

Features.displayName = "Features";

export default Features;
