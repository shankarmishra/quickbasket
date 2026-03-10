import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';
import QBHeader from './components/QBHeader';
import QBProductCard from './components/QBProductCard';
import QBCartRow from './components/QBCartRow';
import QBToast from './components/QBToast';
import QBLoadingSpinner from './components/QBLoadingSpinner';
import QBErrorBanner from './components/QBErrorBanner';
import useQBCart from './hooks/useQBCart';
import Orders from './pages/Orders';

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  
  const {
    cartItems,
    loading: cartLoading,
    error: cartError,
    itemsCount,
    fetchCart,
    addToCart,
    removeFromCart,
  } = useQBCart();

  // Toast state
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  // Show toast notification
  const showToast = (message, type = 'success') => {
   setToast({ visible: true, message, type });
  };

  // Hide toast
  const hideToast = () => {
   setToast({ visible: false, message: '', type: 'success' });
  };

  // Fetch products on mount
  useEffect(() => {
    console.log('QuickBasket loaded — built by Shankar Mishra');
    
    const fetchData = async () => {
     setLoadingProducts(true);
      try {
        // Fetch products
        const productsRes = await axios.get(`${API_URL}/products`);
       if (productsRes.data.success) {
         setProducts(productsRes.data.data || []);
         setFilteredProducts(productsRes.data.data || []);
        }

        // Fetch categories
        const categoriesRes = await axios.get(`${API_URL}/products/categories`);
       if (categoriesRes.data.success) {
         setCategories(categoriesRes.data.data || []);
        }

        // Fetch cart
        await fetchCart();
      } catch (err) {
        console.error('Error fetching data:', err);
        showToast('Failed to load products', 'error');
      } finally {
       setLoadingProducts(false);
      }
    };

    fetchData();
  }, [fetchCart]);

  // Filter products when search or category changes
  useEffect(() => {
    let result= [...products];

   if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

   if (searchQuery) {
      result= result.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

   setFilteredProducts(result);
  }, [searchQuery, selectedCategory, products]);

  // Handle add to cart
  const handleAddToCart = async (productId, quantity) => {
    const result= await addToCart(productId, quantity);
    
   if (result?.success) {
      showToast('Product added to cart successfully!');
    } else {
      showToast(result?.message || 'Failed to add product', 'error');
    }
  };

  // Handle remove from cart
  const handleRemoveFromCart = async (cartItemId) => {
    const result = await removeFromCart(cartItemId);
    
   if (result?.success) {
      showToast('Item removed from cart');
    } else {
      showToast(result?.message || 'Failed to remove item', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <QBHeader cartCount={itemsCount} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Banner */}
        {cartError && (
          <QBErrorBanner message={cartError} onDismiss={() => {}} />
        )}

        {/* Loading State */}
        {loadingProducts ? (
          <QBLoadingSpinner message="Loading products..." />
        ) : (
          <>
            {/* Filters Section */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Search */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Search Products
                  </label>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search by name..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Filter by Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Products</h2>
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                  <p className="text-gray-500 text-lg">No products found</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <QBProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={handleAddToCart}
                      isAdding={cartLoading}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Cart Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Shopping Cart</h2>
              
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                  <p className="text-gray-400 text-sm mt-2">Add some products to get started!</p>
                </div>
              ) : (
                <div>
                  {/* Cart Items */}
                  <div className="space-y-2 mb-6">
                    {cartItems.map((item) => (
                      <QBCartRow
                        key={item.id}
                        item={item}
                        onRemove={handleRemoveFromCart}
                      />
                    ))}
                  </div>

                  {/* Cart Summary */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Subtotal:</span>
                      <span className="font-semibold">₹{cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-600">Delivery Charge:</span>
                      <span className="font-semibold">
                        {cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) < 500 ? '₹40.00' : 'Free'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xl font-bold text-green-600 border-t pt-2 mt-2">
                      <span>Grand Total:</span>
                      <span>
                        ₹{(cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) + 
                           (cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0) < 500 ? 40 : 0)).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      {/* Toast Notification */}
      <QBToast
        message={toast.message}
        type={toast.type}
        visible={toast.visible}
        onClose={hideToast}
      />
    </div>
  );
}

export default App;
