import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getProducts } from "../services/api";


const Accordion = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-300">
      <button
        className="w-full flex justify-between items-center py-3 text-left font-medium text-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title}
        <span>{isOpen ? "▲" : "▼"}</span>
      </button>
      {isOpen && <div className="text-gray-600 pb-4">{content}</div>}
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProducts(); // fetch all and find id
        const prod = res.data.find((p) => p._id === id);
        setProduct(prod);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 flex flex-col md:flex-row gap-8 min-h-screen">
      <div className="md:w-1/2">
        <motion.img
          src={product.photo || "/assets/logo.png"}
          alt={product.name}
          className="w-full rounded"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </div>

      <div className="md:w-1/2 flex flex-col gap-4">
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-xl text-gray-700">${product.price}</p>
        <p className="text-gray-500">{product.category}</p>

        <Accordion
          title="Description"
          content="Detailed description of the product goes here."
        />
        <Accordion title="Material" content="Material info here." />
        <Accordion title="Delivery & Returns" content="Delivery info here." />

        <button className="mt-4 px-6 py-2 bg-teal-500 text-white rounded">
          Add To Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
