import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SunIcon, MoonIcon, MagnifyingGlassIcon } from "@heroicons/react/24/solid";
import SearchDrawer from "./SearchDrawer";

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false); // sidebar toggle if you need
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <nav className="flex justify-between items-center p-4 bg-white dark:bg-black text-black dark:text-white shadow-md">
        {/* Logo */}
        <Link to="/" className="font-bold text-xl">COMETICA</Link>

        {/* Center Links */}
        <div className="hidden md:flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
        
        </div>

        {/* Right icons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
          >
            <MagnifyingGlassIcon className="w-6 h-6" />
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
          >
            {darkMode ? (
              <SunIcon className="w-6 h-6 text-yellow-400" />
            ) : (
              <MoonIcon className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Search Drawer */}
      <SearchDrawer isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Navbar;
