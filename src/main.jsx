
import { createRoot } from "react-dom/client";
import "./index.css";
import "./i18n";
import App from "./App.jsx";
import { DataProvider } from "./context/DataContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { ToastContainer } from "react-toastify";
import { useTranslation } from "react-i18next";
import ScrollToTop from "react-scroll-to-top";

const DirectionalToast = () => {
  const { i18n } = useTranslation();
  const isArabic = i18n.language === "ar";

  return (
    <ToastContainer
      position={isArabic ? "bottom-left" : "bottom-right"}
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick={false}
      rtl={isArabic}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
  );
};

createRoot(document.getElementById("root")).render(
  <DataProvider>
    <CartProvider>
      <App />

      <ScrollToTop
        color="white"
        smooth
        style={{
          backgroundColor: "#155dfc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "12px",
        }}
        aria-label="Scroll to top"
        title="Scroll to top"
      />

      <DirectionalToast />
    </CartProvider>
  </DataProvider>
);
