import React, { useState, useEffect } from 'react';
import axios from 'axios';
import QBHeader from '../components/QBHeader';
import QBLoadingSpinner from '../components/QBLoadingSpinner';
import QBErrorBanner from '../components/QBErrorBanner';
import QBToast from '../components/QBToast';

const API_URL = import.meta.env.VITE_API_URL;

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState({ visible: false, message: '', type: 'success' });

  useEffect(() => {
    fetchOrders();
  }, []);

  const showToast = (message, type = 'success') => {
  setToast({ visible: true, message, type });
  };

  const hideToast = () => {
  setToast({ visible: false, message: '', type: 'success' });
  };

  const fetchOrders = async () => {
  setLoading(true);
  setError(null);
    try {
     const response = await axios.get(`${API_URL}/orders`);
    if (response.data.success) {
      setOrders(response.data.data || []);
      }
    } catch (err) {
    setError('Failed to load orders');
    console.error('Error fetching orders:', err);
    } finally {
    setLoading(false);
    }
  };

  const cancelOrder= async (orderId) => {
  if (!window.confirm(`Are you sure you want to cancel Order #${orderId}?`)) {
      return;
    }

  setLoading(true);
    try {
     const response = await axios.delete(`${API_URL}/orders/${orderId}`);
    if (response.data.success) {
       showToast('Order cancelled successfully');
       fetchOrders();
      }
    } catch (err) {
    setError('Failed to cancel order');
    console.error('Error cancelling order:', err);
    } finally {
    setLoading(false);
    }
  };

  const getStatusColor = (status) => {
   switch(status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

 return (
    <div className="min-h-screen bg-gray-50">
      <QBHeader cartCount={0} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">My Orders</h1>
          <p className="text-gray-600">Track and manage your orders</p>
        </div>

        {/* Error Banner */}
        {error && <QBErrorBanner message={error} onDismiss={() => setError(null)} />}

        {/* Loading State */}
        {loading && <QBLoadingSpinner message="Loading orders..." />}

        {/* Orders List */}
        {!loading && orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <svg className="w-20 h-20 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Orders Yet</h3>
            <p className="text-gray-500 mb-6">Start shopping to see your orders here!</p>
            <a
             href="/"
            className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
           >
             Start Shopping
           </a>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {/* Order Header */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">Order #{order.id}</h3>
                    <p className="text-sm text-gray-500">{new Date(order.created_at).toLocaleString()}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <div className="space-y-3">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                        <div className="flex items-center space-x-4">
                          <img
                           src={item.product.image_url}
                          alt={item.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div>
                            <h4 className="font-medium text-gray-800">{item.product.name}</h4>
                            <p className="text-sm text-gray-500">
                              Qty: {item.quantity} × ₹{item.product.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-800">₹{(item.product.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="space-y-2">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal:</span>
                        <span>₹{order.subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-gray-600">
                        <span>Delivery Charge:</span>
                        <span>₹{order.delivery_charge.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-xl font-bold text-green-600 pt-2 border-t">
                        <span>Grand Total:</span>
                        <span>₹{order.grand_total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {order.status !== 'cancelled' && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <button
                       onClick={() => cancelOrder(order.id)}
                      className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors font-medium"
                     >
                       Cancel Order
                     </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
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

export default Orders;
