
import { useState } from "react";
import { useTranslation } from "react-i18next";
import useSEO from "../hooks/useSEO";
import { toast } from "react-toastify";
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from "react-icons/fa";

const Contact = () => {
  const { t } = useTranslation();

  useSEO({
    title: t("contact.seoTitle"),
    description: t("contact.seoDescription"),
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const validate = () => {
    const e = {};

    if (!form.name.trim()) {
      e.name = t("contact.errors.name");
    }

    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      e.email = t("contact.errors.email");
    }

    if (!form.message.trim()) {
      e.message = t("contact.errors.message");
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((p) => ({ ...p, [name]: value }));

    if (errors[name]) {
      setErrors((p) => ({ ...p, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);

    toast.success(t("contact.success"));

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      label: t("contact.info.address"),
      value: "Khatima, Uttarakhand, India",
    },
    {
      icon: FaEnvelope,
      label: t("contact.info.email"),
      value: "support@novashop.com",
      href: "mailto:support@novashop.com",
    },
    {
      icon: FaPhone,
      label: t("contact.info.phone"),
      value: "+91 6396 096 431",
      href: "tel:+916396096431",
    },
  ];

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 bg-white dark:bg-white/5 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 outline-none focus:ring-2 focus:ring-[#155dfc]/30 ${
      errors[field]
        ? "border-red-400 focus:border-red-400"
        : "border-gray-200 dark:border-white/10 focus:border-[#155dfc]"
    }`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f4ff] to-[#e8edf8] dark:from-[#0a0f1a] dark:to-[#111827] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-5xl">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-3">
            {t("contact.title")}{" "}
            <span className="text-[#155dfc]">
              {t("contact.titleHighlight")}
            </span>
          </h1>

          <p className="text-gray-600 dark:text-gray-400 text-base max-w-md mx-auto">
            {t("contact.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">

          {/* Contact Info */}
          <aside
            className="md:col-span-2 space-y-4"
            aria-label={t("contact.info.ariaLabel")}
          >
            <div className="bg-[#155dfc] rounded-2xl p-6 text-white">
              <h2 className="text-xl font-bold mb-2">NovaShop</h2>

              <p className="text-white/90 text-sm leading-relaxed">
                {t("contact.info.description")}
              </p>
            </div>

            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="bg-white dark:bg-[#111827] rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#155dfc]/10 flex items-center justify-center flex-shrink-0">
                    <Icon
                      className="text-[#155dfc] text-lg"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
                      {item.label}
                    </p>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-semibold text-gray-800 dark:text-white hover:text-[#155dfc] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Response time */}
            <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-4 border border-green-200 dark:border-green-800/50 flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full bg-green-500 animate-pulse"
                aria-hidden="true"
              />

              <div>
                <p className="text-sm font-semibold text-green-700 dark:text-green-400">
                  {t("contact.responseTime.title")}
                </p>

                <p className="text-xs text-green-600 dark:text-green-500">
                  {t("contact.responseTime.value")}
                </p>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="md:col-span-3 bg-white dark:bg-[#111827] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              {t("contact.form.title")}
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              noValidate
              aria-label={t("contact.form.ariaLabel")}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
                  >
                    {t("contact.form.name")}
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder={t("contact.form.namePlaceholder")}
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    className={inputClass("name")}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />

                  {errors.name && (
                    <p
                      id="name-error"
                      className="text-xs text-red-500 mt-1"
                      role="alert"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
                  >
                    {t("contact.form.email")}
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder={t("contact.form.emailPlaceholder")}
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    className={inputClass("email")}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />

                  {errors.email && (
                    <p
                      id="email-error"
                      className="text-xs text-red-500 mt-1"
                      role="alert"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
                >
                  {t("contact.form.subject")}
                </label>

                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder={t("contact.form.subjectPlaceholder")}
                  value={form.subject}
                  onChange={handleChange}
                  className={inputClass("subject")}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
                >
                  {t("contact.form.message")}
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder={t("contact.form.messagePlaceholder")}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass("message")} resize-none`}
                  aria-required="true"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />

                {errors.message && (
                  <p
                    id="message-error"
                    className="text-xs text-red-500 mt-1"
                    role="alert"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={sending}
                className="w-full py-3.5 rounded-xl font-bold text-white bg-[#155dfc] hover:bg-[#1249d4] transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-[#155dfc]/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {sending ? (
                  <>
                    <span
                      className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"
                      aria-hidden="true"
                    />
                    <span>{t("contact.form.sending")}</span>
                  </>
                ) : (
                  t("contact.form.submit")
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
