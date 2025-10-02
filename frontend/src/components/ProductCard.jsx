import React from "react";

const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <div className="border rounded-lg p-4 bg-white dark:bg-gray-800 shadow hover:shadow-lg transition duration-300">
      {/* Product Image */}
      <img
        src={product.photo}
        alt={product.name}
        className="w-full h-48 object-cover rounded mb-4 border border-gray-200 dark:border-gray-700"
      />

      {/* Product Name */}
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {product.name}
      </h3>

      {/* Product Price */}
      <p className="text-gray-700 dark:text-gray-300 mb-2">${product.price}</p>

      {/* Product Category */}
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{product.category}</p>

      {/* Action Buttons */}
      <div className="flex justify-between">
        <button
          onClick={() => onEdit(product)}
          className="px-3 py-1 bg-teal-500 text-white rounded hover:bg-teal-600 dark:bg-teal-600 dark:hover:bg-teal-700 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(product._id)}
          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
