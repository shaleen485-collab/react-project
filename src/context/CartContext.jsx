import { createContext, useState } from "react";

/* ✅ NAMED EXPORT */
export const CartContext = createContext();

/* ✅ NAMED EXPORT */
export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    const exists = cart.find(item => item.id === product.id);

    if (exists) {
      setCart(
        cart.map(item =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
      alert(`${product.name} - Item added to cart!`);
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
      alert(`${product.name} - Item added to cart!`);
    }
  }

  function increaseQty(id) {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  }

  function decreaseQty(id) {
    setCart(
      cart
        .map(item =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter(item => item.qty > 0)
    );
  }

  function removeFromCart(id) {
    setCart(cart.filter(item => item.id !== id));
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
