import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext.jsx';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  
  // Initialize cart state from localStorage for logged-in users
  const [items, setItems] = useState(() => {
    // Only try to load from localStorage if we have a user and auth is not loading
    if (!user || authLoading) return [];
    try {
      const key = `cart_${user.id || user._id || user.email || 'user'}`;
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const getStorageKey = () => {
    if (!isAuthenticated || !user) return null;
    const userId = user.id || user._id || user.email || 'user';
    return `cart_${userId}`;
  };

  // Update cart when user changes (login/logout) and auth is not loading
  useEffect(() => {
    if (authLoading) return; // Don't update while auth is loading
    
    if (!user) {
      setItems([]);
      return;
    }
    
    try {
      const key = getStorageKey();
      const stored = localStorage.getItem(key);
      setItems(stored ? JSON.parse(stored) : []);
    } catch {
      setItems([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id || user?._id || user?.email, authLoading]);

  const addItem = (product) => {
    setItems((prev) => [...prev, product]);
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const clearCart = () => setItems([]);

  // Persist cart whenever items change for logged-in user
  useEffect(() => {
    const key = getStorageKey();
    if (!key) return; // only persist for authenticated users
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      // Non-fatal: storage might be full or unavailable
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, isAuthenticated, user]);

  const value = useMemo(() => ({ items, addItem, removeItem, clearCart }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}


