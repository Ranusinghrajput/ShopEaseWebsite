import { FiShoppingCart, FiMenu, FiSearch, FiX, FiMoon, FiSun } from "react-icons/fi";
import { useContext, useState, useRef } from "react";
import { CartContext } from "../context/cart-context";
import CartSidebar from "./CartSidebar";
import { useNavigate } from "react-router-dom";
import products from "../data/products";

function Navbar({ darkMode, setDarkMode }) {
  const { cart } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const suggestions = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  ).slice(0, 5);

  const handleSearchClick = () => {
    setSearchOpen(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleSelectProduct = (id) => {
    setSearchTerm("");
    setSearchOpen(false);
    navigate(`/product/${id}`);
  };

  return (
    <>
      <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-50 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">

          {/* Logo */}
          <h1
            className="text-2xl font-bold text-indigo-600 cursor-pointer"
            onClick={() => navigate("/")}
          >
            ShopEase
          </h1>

          {/* Right Side Icons */}
          <div className="flex items-center gap-4 relative">

            {/* 🔎 Search */}
            {!searchOpen && (
              <FiSearch
                className="text-xl cursor-pointer text-gray-700 dark:text-gray-200 hover:text-indigo-600 transition"
                onClick={handleSearchClick}
              />
            )}

            {searchOpen && (
              <div className="relative w-48 sm:w-64 md:w-72">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />

                <FiX
                  className="absolute top-3 right-3 text-gray-400 cursor-pointer"
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchTerm("");
                  }}
                />

                {searchTerm && suggestions.length > 0 && (
                  <div className="absolute top-12 left-0 w-full bg-white dark:bg-gray-800 shadow-lg rounded-xl border dark:border-gray-700 z-50 max-h-60 overflow-y-auto">
                    {suggestions.map(product => (
                      <div
                        key={product.id}
                        onClick={() => handleSelectProduct(product.id)}
                        className="px-4 py-2 hover:bg-indigo-50 dark:hover:bg-gray-700 cursor-pointer text-sm dark:text-white"
                      >
                        {product.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 🌙 Dark Mode Toggle */}
            <div
              className="cursor-pointer text-xl text-gray-700 dark:text-gray-200 hover:text-indigo-600 transition"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </div>

            {/* 🛒 Cart */}
            <div
              className="relative cursor-pointer"
              onClick={() => setIsOpen(true)}
            >
              <FiShoppingCart className="text-xl text-gray-700 dark:text-gray-200 hover:text-indigo-600 transition" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs px-2 py-0.5 rounded-full">
                  {totalItems}
                </span>
              )}
            </div>

          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <FiMenu
              className="text-2xl cursor-pointer text-gray-700 dark:text-gray-200"
              onClick={() => setMenuOpen(!menuOpen)}
            />
          </div>
        </div>
      </nav>

      <CartSidebar isOpen={isOpen} setIsOpen={setIsOpen} />
    </>
  );
}

export default Navbar;