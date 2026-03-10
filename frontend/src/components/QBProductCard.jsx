import React, { useState } from 'react';

const QBProductCard = ({ product, onAddToCart, isAdding }) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
   if (onAddToCart && product.stock_qty > 0) {
      onAddToCart(product.id, quantity);
     setQuantity(1); // Reset quantity after adding
    }
  };

  const isOutOfStock = product.stock_qty === 0;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative h-48 bg-gray-200">
        <img
          src={product.image_url || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={product.name}
          className="w-full h-full object-cover"
          onError={(e) => {
           e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Available';
          }}
        />
        {isOutOfStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg">OUT OF STOCK</span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-2">{product.category}</p>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-xl font-bold text-green-600">
            ₹{product.price.toFixed(2)} / {product.unit}
          </span>
          <span className="text-xs text-gray-500">
            Stock: {product.stock_qty} {product.unit}(s)
          </span>
        </div>

        {/* Quantity Selector */}
        {!isOutOfStock && (
          <div className="mb-3">
            <label className="block text-sm text-gray-600 mb-1">
              Quantity:
            </label>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(product.stock_qty, quantity + 1))}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
                disabled={quantity >= product.stock_qty}
              >
                +
              </button>
            </div>
          </div>
        )}

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock || isAdding}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
            isOutOfStock
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : isAdding
              ? 'bg-yellow-400 text-white cursor-wait'
              : 'bg-green-600 text-white hover:bg-green-700'
          }`}
        >
          {isOutOfStock ? 'Out of Stock' : isAdding ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default QBProductCard;
