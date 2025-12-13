import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem } from '../types';

interface CartContextType {
  cart: CartItem[];
  isCartOpen: boolean;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: number, isCombo: boolean) => void;
  updateQuantity: (productId: number, isCombo: boolean, delta: number) => void;
  clearCart: () => void;
  toggleCart: (isOpen: boolean) => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Intentar recuperar del localStorage al iniciar
    const savedCart = localStorage.getItem('panchos_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Guardar en localStorage cada vez que cambie el carrito
  useEffect(() => {
    localStorage.setItem('panchos_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: Product, quantity: number) => {
    setCart(prevCart => {
      // Determinar ID único (considerando si es combo o producto normal)
      const productId = product.is_combo ? product.id_combo : (product.id_producto || product.id);
      
      const existingItemIndex = prevCart.findIndex(item => {
        const itemId = item.is_combo ? item.id_combo : (item.id_producto || item.id);
        // Comparar IDs y tipo (combo vs normal)
        return itemId === productId && item.is_combo === product.is_combo;
      });

      if (existingItemIndex > -1) {
        // Si existe, actualizar cantidad
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      } else {
        // Si no existe, agregar nuevo
        return [...prevCart, { ...product, quantity }];
      }
    });
    setIsCartOpen(true); // Abrir carrito al agregar para feedback visual
  };

  const removeFromCart = (targetId: number, isCombo: boolean) => {
    setCart(prevCart => prevCart.filter(item => {
        const itemId = item.is_combo ? item.id_combo : (item.id_producto || item.id);
        const itemIsCombo = !!item.is_combo;
        return !(itemId === targetId && itemIsCombo === isCombo);
    }));
  };

  const updateQuantity = (targetId: number, isCombo: boolean, delta: number) => {
    setCart(prevCart => prevCart.map(item => {
        const itemId = item.is_combo ? item.id_combo : (item.id_producto || item.id);
        const itemIsCombo = !!item.is_combo;
        
        if (itemId === targetId && itemIsCombo === isCombo) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
    }));
  };

  const clearCart = () => setCart([]);
  const toggleCart = (isOpen: boolean) => setIsCartOpen(isOpen);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (Number(item.precio) * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
      cart, 
      isCartOpen, 
      addToCart, 
      removeFromCart, 
      updateQuantity, 
      clearCart, 
      toggleCart,
      cartCount,
      cartTotal
    }}>
      {children}
    </CartContext.Provider>
  );
};