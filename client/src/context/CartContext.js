import React, { createContext, useState, useContext, useCallback } from "react";
import api from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const { userInfo } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!userInfo) return;
    try {
      const { data } = await api.get("/cart");
      setCartItems(data);
    } catch (error) {
      console.error(error);
    }
  }, [userInfo]);

  const addToCart = async (productId, quantity = 1) => {
    const { data } = await api.post("/cart", { productId, quantity });
    setCartItems((prev) => {
      const exists = prev.find((item) => item._id === data._id);
      if (exists) {
        return prev.map((item) => (item._id === data._id ? data : item));
      }
      return [...prev, data];
    });
    return data;
  };

  const updateQuantity = async (id, quantity) => {
    const { data } = await api.put(`/cart/${id}`, { quantity });
    setCartItems((prev) => prev.map((item) => (item._id === id ? data : item)));
  };

  const removeFromCart = async (id) => {
    await api.delete(`/cart/${id}`);
    setCartItems((prev) => prev.filter((item) => item._id !== id));
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider
      value={{ cartItems, fetchCart, addToCart, updateQuantity, removeFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
