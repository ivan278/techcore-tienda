"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// 1. Agregamos clearCart a la definición del tipo
interface CartContextType {
  cart: any[];
  addToCart: (producto: any) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void; // <--- Nueva función aquí
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<any[]>([]);

  // 2. Definimos la función para vaciar el carrito
  const clearCart = () => {
    setCart([]);
  };

  const addToCart = (producto: any) => {
    setCart((prev) => [...prev, producto]);
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => {
      // Solo eliminamos la primera coincidencia para no borrar todos si hay duplicados
      const index = prev.findIndex((item) => item.id === id);
      if (index !== -1) {
        const newCart = [...prev];
        newCart.splice(index, 1);
        return newCart;
      }
      return prev;
    });
  };

  const cartCount = cart.length;

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de un CartProvider");
  return context;
};