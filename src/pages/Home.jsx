
import useSEO from "../hooks/useSEO";
import { useTranslation } from "react-i18next";

import Carousel from "../components/Homepage_Components/Carousel";
import MidBanner from "../components/Homepage_Components/MidBanner";
import Features from "../components/Homepage_Components/Features";
import Reviews from "../components/Homepage_Components/Review";
import UseCaseSection from "../components/Homepage_Components/UseCaseSection";
import Category from "../components/Homepage_Components/Category";
import Deals from "../components/Homepage_Components/Deals";

const Home = () => {
  const { t } = useTranslation();

  const homeSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: t("home.seoSchemaName"),
    url: "https://knovashop.vercel.app/",
    description: t("home.seoSchemaDescription"),
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".hero-description"],
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: t("home.breadcrumb"),
          item: "https://knovashop.vercel.app/",
        },
      ],
    },
  };

  useSEO({
    title: t("home.seoTitle"),
    description: t("home.seoDescription"),
    schema: homeSchema,
  });

  return (
    <div className="overflow-x-hidden">
      <Category />
      <Carousel />
      <UseCaseSection />
      <Deals />
      <MidBanner />
      <Features />
      <Reviews />
    </div>
  );
};

export default Home;
