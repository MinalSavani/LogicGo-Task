import React, { useState, useEffect } from "react";

const ProductForm = ({ onClose, onSubmit, initialData }) => {
  // Ensure default values are always strings
  const [name, setName] = useState(initialData?.name || "");
  const [price, setPrice] = useState(initialData?.price?.toString() || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [image, setImage] = useState(initialData?.image || "");

  // Update state if initialData changes (edit case)
  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setPrice(initialData.price?.toString() || "");
      setCategory(initialData.category || "");
      setImage(initialData.image || "");
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ensure price is sent as number
    onSubmit({
      name,
      price: Number(price),
      category,
      image,
    });
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg w-96 space-y-4 shadow-lg"
      >
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          {initialData ? "Edit Product" : "Add Product"}
        </h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
          required
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
          required
        />

        <div className="flex justify-between mt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-400 dark:bg-gray-600 text-white rounded hover:bg-gray-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600"
          >
            {initialData ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;

