import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const stored = localStorage.getItem('dineease_cart');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('dineease_cart', JSON.stringify(items));
  }, [items]);

  const addItem = (menuItem, quantity = 1, specialInstructions = '') => {
    setItems((prev) => {
      const existing = prev.find(
        (i) => i.menuItem === menuItem._id && i.specialInstructions === specialInstructions
      );
      if (existing) {
        return prev.map((i) =>
          i.menuItem === menuItem._id && i.specialInstructions === specialInstructions
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [
        ...prev,
        {
          menuItem: menuItem._id,
          name: menuItem.name,
          image: menuItem.image,
          price: menuItem.price,
          quantity,
          specialInstructions,
        },
      ];
    });
  };

  const removeItem = (menuItemId, specialInstructions = '') => {
    setItems((prev) =>
      prev.filter((i) => !(i.menuItem === menuItemId && i.specialInstructions === specialInstructions))
    );
  };

  const updateQuantity = (menuItemId, specialInstructions, quantity) => {
    if (quantity <= 0) {
      removeItem(menuItemId, specialInstructions);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.menuItem === menuItemId && i.specialInstructions === specialInstructions
          ? { ...i, quantity }
          : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, totalAmount, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
