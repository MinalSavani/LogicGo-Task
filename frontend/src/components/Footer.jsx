import React from "react";
import { Link } from "react-router-dom";

import { FaXTwitter, FaPinterest, FaLinkedin, FaTiktok, FaYoutube } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="flex flex-col px-6 py-10 bg-white dark:bg-black text-gray-900 dark:text-gray-400 mt-auto">
      {/* Logo */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
  Cometica
</h1>
      </div>

      {/* Social Icons */}
      <div className="flex flex-wrap gap-6 mb-6">
        <a className="text-xl hover:text-gray-400 dark:hover:text-white"><FaXTwitter /></a>
        <a className="text-xl hover:text-gray-400 dark:hover:text-white"><AiFillInstagram /></a>
        <a className="text-xl hover:text-gray-400 dark:hover:text-white"><FaPinterest /></a>
        <a className="text-xl hover:text-gray-400 dark:hover:text-white"><FaLinkedin /></a>
        <a className="text-xl hover:text-gray-400 dark:hover:text-white"><FaTiktok /></a>
        <a className="text-xl hover:text-gray-400 dark:hover:text-white"><FaYoutube /></a>
      </div>

      <p className="max-w-md mb-6">
        Welcome to Cometica, your fashion destination. Discover the latest trends, find perfect pieces for your wardrobe, and enjoy seamless online shopping.
      </p>

      {/* Links */}
      <div className="flex flex-col sm:flex-row justify-between gap-6">
        <div className="flex flex-col gap-2">
          <p className="font-bold text-white">Product</p>
          <Link to="/">Home</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/">Promotions</Link>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-bold text-white">Company</p>
          <Link to="/contact">Contact</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/faq">FAQ</Link>
        </div>

        <div className="flex flex-col gap-2">
          <p className="font-bold text-white">Legal</p>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/">404</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
