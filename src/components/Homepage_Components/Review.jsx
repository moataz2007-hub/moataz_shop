
import { memo } from "react";
import { useTranslation } from "react-i18next";

const reviews = [
  {
    name: "Kulvinder Kumar Khurashi",
    role: "verifiedBuyer",
    review: "review1",
    rating: 5,
  },
  {
    name: "Mohd. Kunal Yadav",
    role: "happyCustomer",
    review: "review2",
    rating: 4,
  },
  {
    name: "Aamir Tripathi",
    role: "regularUser",
    review: "review3",
    rating: 5,
  },
  {
    name: "Ram Khan",
    role: "regularUser",
    review: "review4",
    rating: 3,
  },
  {
    name: "Dr. Aarti Salmani",
    role: "happyCustomer",
    review: "review5",
    rating: 5,
  },
  {
    name: "Pawan Tripathi",
    role: "madBuilder",
    review: "review6",
    rating: 5,
  },
];

const Reviews = memo(() => {
  const { t } = useTranslation();

  const translatedReviews = reviews.map((item) => ({
    ...item,
    translatedRole: t(`reviews.roles.${item.role}`),
    translatedReview: t(`reviews.messages.${item.review}`),
  }));

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: translatedReviews.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: r.name,
        },
        reviewBody: r.translatedReview,
        reviewRating: {
          "@type": "Rating",
          ratingValue: r.rating,
          bestRating: 5,
        },
        itemReviewed: {
          "@type": "Store",
          name: "NovaShop",
        },
      },
    })),
  };

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-[#efeeea] dark:bg-[#080d10] py-10"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewSchema),
        }}
      />

      <div className="px-4 mx-auto max-w-7xl">
        <h2
          id="reviews-heading"
          className="mb-12 text-3xl font-extrabold md:text-4xl text-center text-black dark:text-white"
        >
          {t("reviews.heading")}{" "}
          <span className="text-[#155dfc]">
            {t("reviews.highlight")}
          </span>
        </h2>

        <ul
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-label={t("reviews.ariaLabel")}
        >
          {translatedReviews.map((item) => (
            <li key={item.name}>
              <article className="p-6 h-full transition-all duration-300 bg-white border dark:bg-black border-black/10 dark:border-white/25 rounded-2xl hover:shadow-lg hover:-translate-y-1">
                <div
                  className="flex mb-3"
                  role="img"
                  aria-label={t("reviews.ratingLabel", {
                    rating: item.rating,
                  })}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`text-sm ${
                        i < item.rating
                          ? "text-[#fcb715]"
                          : "text-gray-300"
                      }`}
                      aria-hidden="true"
                    >
                      ★
                    </span>
                  ))}
                </div>

                <p className="mb-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                  &ldquo;{item.translatedReview}&rdquo;
                </p>

                <div>
                  <h3 className="font-semibold text-[#155dfc] text-sm">
                    {item.name}
                  </h3>

                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {item.translatedRole}
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});

Reviews.displayName = "Reviews";

export default Reviews;
