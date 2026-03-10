import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const useQBCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [summary, setSummary] = useState(null);

  // Fetch cart items
  const fetchCart = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_URL}/cart`);
      if (response.data.success) {
        setCartItems(response.data.data || []);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch cart');
      console.error('Error fetching cart:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Add item to cart
  const addToCart = useCallback(async (productId, quantity) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${API_URL}/cart`, {
        product_id: productId,
        quantity: quantity,
      });
      
      if (response.data.success) {
        // Refresh cart after adding
        await fetchCart();
        return { success: true, data: response.data };
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to add item to cart';
      setError(errorMessage);
      return { 
        success: false, 
        message: errorMessage,
        errors: err.response?.data?.errors || {}
      };
    } finally {
      setLoading(false);
    }
  }, [fetchCart]);

  // Remove item from cart
  const removeFromCart = useCallback(async (cartItemId) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.delete(`${API_URL}/cart/${cartItemId}`);
      if (response.data.success) {
        // Refresh cart after removing
        await fetchCart();
        return { success: true };
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to remove item from cart');
      console.error('Error removing item:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to remove item' };
    } finally {
      setLoading(false);
    }
  }, [fetchCart]);

  // Fetch cart summary
  const fetchSummary = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_URL}/cart/summary`);
      if (response.data.success) {
        setSummary(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch cart summary');
      console.error('Error fetching summary:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Get total items count
  const itemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return {
    cartItems,
    loading,
    error,
    summary,
    itemsCount,
    fetchCart,
    addToCart,
    removeFromCart,
    fetchSummary,
  };
};

export default useQBCart;
