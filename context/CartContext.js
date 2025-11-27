import { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Загрузка корзины при запуске приложения
  useEffect(() => {
    async function loadCart() {
      try {
        const storedCart = await AsyncStorage.getItem('cart');
        if (storedCart) setCartItems(JSON.parse(storedCart));
      } catch (error) {
        console.log('Ошибка загрузки корзины:', error);
      }
    }
    loadCart();
  }, []);

  // Сохранение корзины при изменении
  useEffect(() => {
    async function saveCart() {
      try {
        await AsyncStorage.setItem('cart', JSON.stringify(cartItems));
      } catch (error) {
        console.log('Ошибка сохранения корзины:', error);
      }
    }
    saveCart();
  }, [cartItems]);

  function addToCart(product) {
    const cartItem = {
      ...product,
      cartId: Date.now() + Math.random()
    };
    setCartItems(prev => [...prev, cartItem]);
  }

  function removeFromCart(cartId) {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  }

  function clearCart() {
    setCartItems([]);
  }

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}