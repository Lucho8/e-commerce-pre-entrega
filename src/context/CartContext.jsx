import { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (item, quantity) => {
    if (isInCart(item.id)) {
      setCart(cart.map(prod => prod.id === item.id ? { ...prod, quantity: prod.quantity + quantity } : prod));
    } else {
      setCart([...cart, { ...item, quantity }]);
    }
  };

  const removeItem = (itemId) => {
    const cartUpdated = cart.filter(prod => prod.id !== itemId);
    setCart(cartUpdated);
  };

  const clearCart = () => setCart([]);
  const isInCart = (itemId) => cart.some(prod => prod.id === itemId);
  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);


  return (
    <CartContext.Provider value={{ cart, addToCart, removeItem, clearCart, totalQuantity, total }}>
      {children}
    </CartContext.Provider>
  );
};