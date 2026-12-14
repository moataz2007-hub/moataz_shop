
/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import { toast } from "react-toastify";
import i18n from "../i18n";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState([]);

  const addToCart = (product) => {
    const itemInCart = cartItem.find((item) => item.id === product.id);

    if (itemInCart) {
      const updatedCart = cartItem.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      setCartItem(updatedCart);
      toast.success(i18n.t("cart.quantityIncreased"));
    } else {
      setCartItem([...cartItem, { ...product, quantity: 1 }]);
      toast.success(i18n.t("cart.added"));
    }
  };

  const updateQuantity = (cartItem, productId, action) => {
    setCartItem(
      cartItem
        .map((item) => {
          if (item.id === productId) {
            let newUnit = item.quantity;

            if (action === "increase") {
              newUnit = newUnit + 1;
              toast.success(i18n.t("cart.quantityIncreased"));
            } else if (action === "decrease") {
              newUnit = newUnit - 1;
              toast.success(i18n.t("cart.quantityDecreased"));
            }

            return newUnit > 0 ? { ...item, quantity: newUnit } : null;
          }

          return item;
        })
        .filter((item) => item != null)
    );
  };

  const deleteItem = (productId) => {
    setCartItem(cartItem.filter((item) => item.id !== productId));
    toast.success(i18n.t("cart.deleted"));
  };

  return (
    <CartContext.Provider
      value={{
        cartItem,
        setCartItem,
        addToCart,
        updateQuantity,
        deleteItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
