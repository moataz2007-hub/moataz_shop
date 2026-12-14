
import { useState } from "react";
import { useTranslation } from "react-i18next";
import useSEO from "../hooks/useSEO";
import {
  FileText,
  ShieldCheck,
  Truck,
  RefreshCcw,
  HelpCircle,
  Mail,
  Phone,
} from "lucide-react";

const tabs = [
  { key: "terms", icon: FileText },
  { key: "privacy", icon: ShieldCheck },
  { key: "shipping", icon: Truck },
  { key: "returns", icon: RefreshCcw },
  { key: "faq", icon: HelpCircle },
];

const PolicyHub = () => {
  const { t } = useTranslation();
  const [active, setActive] = useState("terms");

  useSEO({
    title: t("policyHub.seoTitle"),
    description: t("policyHub.seoDescription"),
  });

  return (
    <section className="bg-[#efeeea] dark:bg-[#080d10] py-20">
      <div className="max-w-5xl px-4 mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-5xl font-extrabold text-center text-black lg:text-5xl md:text-4xl dark:text-white">
            {t("policyHub.title")}{" "}
            <span className="text-[#155dfc]">
              {t("policyHub.titleHighlight")}
            </span>
          </h1>

          <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
            {t("policyHub.subtitle")}
          </p>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={t("policyHub.tabsAriaLabel")}
          className="flex flex-wrap justify-center gap-3 mb-5 bg-white dark:bg-[#11161c] p-5 rounded-2xl"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.key === active;

            return (
              <button
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${tab.key}`}
                id={`tab-${tab.key}`}
                onClick={() => setActive(tab.key)}
                className={`
                  flex items-center gap-2 px-5 py-2.5 rounded-full
                  text-sm font-semibold transition-all
                  ${
                    isActive
                      ? "bg-[#155dfc] text-white"
                      : "bg-[#dce4f167] dark:bg-[#000] text-[#155dfc] hover:bg-[#155dfc]/20"
                  }
                `}
              >
                <Icon size={15} aria-hidden="true" />
                {t(`policyHub.tabs.${tab.key}`)}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-[#11161c] rounded-2xl p-8 md:p-10 shadow-md">
          <h2
            id={`panel-${active}`}
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="mb-6 text-2xl font-extrabold text-center text-black dark:text-white"
          >
            {t(`policyHub.tabs.${active}`)}
          </h2>

          <div className="max-w-3xl mx-auto text-sm leading-relaxed text-start text-gray-700 whitespace-pre-line dark:text-gray-300">
            {t(`policyHub.content.${active}`)}
          </div>

          {/* Contact */}
          <div className="pt-6 mt-12 text-center border-t border-black/10 dark:border-white/10">
            <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              {t("policyHub.contact.title")}
            </p>

            <address className="flex flex-col justify-center gap-6 text-sm font-medium sm:flex-row not-italic">
              <a
                href="mailto:support@novashop.com"
                className="flex items-center justify-center gap-2 text-black dark:text-white hover:text-[#155dfc] transition-colors"
              >
                <Mail
                  size={14}
                  className="text-[#155dfc]"
                  aria-hidden="true"
                />
                support@novashop.com
              </a>

              <a
                href="tel:+919876543210"
                className="flex items-center justify-center gap-2 text-black dark:text-white hover:text-[#155dfc] transition-colors"
              >
                <Phone
                  size={14}
                  className="text-[#155dfc]"
                  aria-hidden="true"
                />
                +91 98765 43210
              </a>
            </address>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PolicyHub;
