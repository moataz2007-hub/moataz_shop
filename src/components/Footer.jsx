
import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaFacebook,
  FaInstagram,
  FaPinterest,
  FaTwitterSquare,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import {
  BsLightningChargeFill,
  BsSendFill,
  BsCheckCircleFill,
} from "react-icons/bs";
import { IoSparklesSharp, IoRocketSharp } from "react-icons/io5";
import { HiTrendingUp } from "react-icons/hi";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email.trim()) {
      setSubscribed(true);

      setTimeout(() => {
        setSubscribed(false);
        setEmail("");
      }, 3000);
    }
  };

  const socialIcons = [
    {
      Icon: FaFacebook,
      name: "Facebook",
      link: "",
    },
    {
      Icon: FaInstagram,
      name: "Instagram",
      link: "",
    },
    {
      Icon: FaTwitterSquare,
      name: "Twitter",
      link: "",
    },
    {
      Icon: FaPinterest,
      name: "Pinterest",
      link: "",
    },
  ];

  const customerServices = [
    { key: "contact", to: "/contact" },
    { key: "shipping", to: "/policyHub" },
    { key: "faqs", to: "/policyHub" },
    { key: "tracking", to: "/cart" },
    { key: "privacy", to: "/policyHub" },
  ];

  const features = [
    { icon: IoSparklesSharp, key: "quality" },
    { icon: IoRocketSharp, key: "delivery" },
    { icon: HiTrendingUp, key: "prices" },
  ];

  const socialStats = [
    { stat: "10K+", key: "facebook" },
    { stat: "5K+", key: "instagram" },
    { stat: "2K+", key: "twitter" },
  ];

  const legalLinks = [
    { key: "privacy", to: "/policyHub" },
    { key: "terms", to: "/policyHub" },
    { key: "cookies", to: "/policyHub" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#fff] dark:bg-[#000000c5]">
      <div className="relative px-4 pt-16 pb-8 mx-auto max-w-7xl sm:px-6 lg:px-8 sm:pt-20">

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 gap-8 mb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" aria-label={t("footer.homeAriaLabel")}>
              <div className="flex items-center gap-2 mb-4 transition-transform duration-200 hover:scale-105">
                <BsLightningChargeFill
                  className="text-3xl text-[#155dfc]"
                  aria-hidden="true"
                />
                <span className="text-2xl sm:text-3xl font-bold text-[#155dfc]">
                  MoatazShop
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-gray-600 sm:text-base dark:text-gray-400">
              {t("footer.tagline")}
            </p>

            {/* Contact Info */}
            <address className="space-y-3 not-italic">
              <div className="flex items-start gap-3 transition-transform duration-200 hover:translate-x-1">
                <FaMapMarkerAlt
                  className="text-[#155dfc] mt-1 flex-shrink-0"
                  aria-hidden="true"
                />
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t("footer.address")}
                </p>
              </div>

              <div className="flex items-center gap-3 transition-transform duration-200 hover:translate-x-1">
                <FaEnvelope
                  className="text-[#155dfc] flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:support@novashop.com"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#155dfc] transition-colors"
                >
                  support@moatazshop.com
                </a>
              </div>

              <div className="flex items-center gap-3 transition-transform duration-200 hover:translate-x-1">
                <FaPhone
                  className="text-[#155dfc] flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:+911234567890"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#155dfc] transition-colors"
                >
                  +0790354829
                </a>
              </div>
            </address>

            {/* Features */}
            <div className="flex flex-wrap gap-2 pt-2">
              {features.map((feature) => (
                <div
                  key={feature.key}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white/50 dark:bg-white/5 backdrop-blur-sm rounded-full border border-gray-200 dark:border-gray-800 transition-transform duration-200 hover:scale-105 text-black dark:text-white"
                >
                  <feature.icon
                    className="text-[#155dfc] text-sm"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-medium">
                    {t(`footer.features.${feature.key}`)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Service */}
          <nav aria-label={t("footer.customerServiceAriaLabel")}>
            <h3 className="text-xl sm:text-2xl font-bold text-[#155dfc] mb-4">
              {t("footer.customerService")}
            </h3>

            <ul className="space-y-3">
              {customerServices.map((service) => (
                <li key={service.key}>
                  <Link
                    to={service.to}
                    className="text-sm sm:text-base text-gray-600 dark:text-gray-400 hover:text-[#155dfc] transition-all duration-300 flex items-center gap-2 hover:translate-x-1"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#155dfc] flex-shrink-0"
                      aria-hidden="true"
                    />
                    {t(`footer.services.${service.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#155dfc]">
              {t("footer.followUs")}
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t("footer.socialDescription")}
            </p>

            <div className="flex flex-wrap gap-3">
              {socialIcons.map(({ Icon, name, link }) => (
                <a
                  key={name}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("footer.followSocial", { name })}
                  className="p-3 transition-all duration-300 bg-white border border-gray-200 shadow-lg group sm:p-4 rounded-2xl dark:bg-gray-900 hover:shadow-2xl dark:border-gray-800 hover:scale-110 hover:bg-[#155dfc] hover:border-[#155dfc]"
                >
                  <Icon
                    className="text-2xl transition-colors duration-300 sm:text-3xl text-gray-700 dark:text-gray-300 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            {/* Social Stats */}
            <dl className="grid grid-cols-3 gap-2 pt-4">
              {socialStats.map(({ stat, key }) => (
                <div
                  key={key}
                  className="p-2 text-center border border-gray-200 rounded-lg bg-white/50 dark:bg-white/5 backdrop-blur-sm dark:border-gray-800 transition-transform duration-200 hover:scale-105"
                >
                  <dd className="text-lg font-bold text-[#155dfc]">
                    {stat}
                  </dd>
                  <dt className="text-[10px] text-gray-500">
                    {t(`footer.socialStats.${key}`)}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#155dfc]">
              {t("footer.newsletterTitle")}
            </h3>

            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t("footer.newsletterDescription")}
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-3"
              aria-label={t("footer.newsletterAriaLabel")}
            >
              <div className="relative">
                <label htmlFor="footer-email" className="sr-only">
                  {t("footer.emailLabel")}
                </label>

                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("footer.emailPlaceholder")}
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-800 focus:border-[#155dfc] outline-none text-gray-800 dark:text-white placeholder-gray-400 transition-all duration-300 shadow-lg"
                  required
                  autoComplete="email"
                />

                <div
                  className="absolute -translate-y-1/2 end-3 top-1/2"
                  aria-hidden="true"
                >
                  <FaEnvelope className="text-gray-400" />
                </div>
              </div>

              <button
                type="submit"
                className="w-full relative overflow-hidden bg-[#155dfc] text-white font-bold py-3 sm:py-3.5 rounded-xl shadow-lg hover:shadow-2xl hover:shadow-[#155dfc]/50 transition-all duration-300 flex items-center justify-center gap-2 hover:scale-105 active:scale-95"
              >
                {subscribed ? (
                  <span className="flex items-center gap-2">
                    <BsCheckCircleFill
                      className="text-xl"
                      aria-hidden="true"
                    />
                    {t("footer.subscribed")}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    {t("footer.subscribe")}
                    <BsSendFill className="text-lg" aria-hidden="true" />
                  </span>
                )}
              </button>
            </form>

            {/* Trust Badge */}
            <div className="flex items-center gap-2 pt-2 text-xs text-gray-500 dark:text-gray-400">
              <BsCheckCircleFill
                className="text-green-500"
                aria-hidden="true"
              />
              <span>{t("footer.noSpam")}</span>
            </div>

            {/* Special Offer */}
            <div className="p-4 rounded-xl bg-[#155dfc] border border-[#155dfc]/20 transition-transform duration-200 hover:scale-105">
              <div className="flex items-center gap-2 mb-2">
                <IoSparklesSharp
                  className="text-[#fffb00]"
                  aria-hidden="true"
                />
                <span className="text-sm font-bold text-white">
                  {t("footer.specialOffer")}
                </span>
              </div>

              <p className="text-xs text-white">
                {t("footer.firstOrderOffer", {
                  discount: "20%",
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center justify-between gap-4 pt-4 text-sm text-gray-600 border-t-2 border-gray-500 sm:flex-row dark:text-gray-400 dark:border-gray-700">
          <p className="flex items-center gap-2 transition-transform duration-200 hover:scale-105">
            &copy; {new Date().getFullYear()}{" "}
            <span className="font-bold text-[#155dfc]">NovaShop</span>
            {t("footer.madeBy")}
          </p>

          <nav
            aria-label={t("footer.legalAriaLabel")}
            className="flex items-center gap-4"
          >
            {legalLinks.map(({ key, to }) => (
              <Link
                key={key}
                to={to}
                className="hover:text-[#155dfc] transition-colors text-xs sm:text-sm"
              >
                {t(`footer.legal.${key}`)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 text-xs transition-transform duration-200 hover:scale-110">
            <BsLightningChargeFill
              className="text-[#f6ff00]"
              aria-hidden="true"
            />
            <span>{t("footer.poweredBy")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
