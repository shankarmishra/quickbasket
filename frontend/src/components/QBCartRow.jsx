import React from 'react';

const QBCartRow = ({ item, onRemove }) => {
  const product = item.product;
  
  if (!product) return null;

  const totalPrice = (product.price * item.quantity).toFixed(2);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        {/* Product Info */}
        <div className="flex items-center space-x-4 flex-1">
          <img
            src={product.image_url || 'https://via.placeholder.com/80x80?text=No+Image'}
           alt={product.name}
           className="w-20 h-20 object-cover rounded-lg"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/80x80?text=Image+Not+Available';
            }}
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
            <p className="text-sm text-gray-500">{product.category}</p>
            <div className="mt-1 text-sm text-gray-600">
              <span className="font-medium">Qty:</span> {item.quantity} {product.unit}(s)
            </div>
          </div>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center space-x-6">
          <div className="text-right">
            <div className="text-xs text-gray-500 mb-1">₹{product.price.toFixed(2)} / {product.unit}</div>
            <div className="text-xl font-bold text-green-600">₹{totalPrice}</div>
          </div>
          
          <button
            onClick={() => onRemove(item.id)}
           className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
            title="Remove from cart"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default QBCartRow;
