import { useState } from "react";
import { motion } from "framer-motion";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("default");

  const categories = ["all", ...new Set(products.map(p => p.category))];

  // ===== FILTER LOGIC =====
  let filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter(product => product.category === selectedCategory);

  // ===== SORT LOGIC =====
  if (sortOption === "low-high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortOption === "high-low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 
                    dark:from-gray-900 dark:to-gray-800 
                    min-h-screen transition-colors duration-300">
      <Hero />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">

        {/* ===== Heading ===== */}
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Explore Our{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-500 bg-clip-text text-transparent">
            Collection
          </span>
        </h2>

        {/* ===== Filter & Sort Bar ===== */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12">

          {/* ===== Categories with Animated Underline ===== */}
          <div className="flex gap-8 overflow-x-auto pb-3 w-full lg:w-auto relative">

            {categories.map(category => (
              <div
                key={category}
                className="relative cursor-pointer"
                onClick={() => setSelectedCategory(category)}
              >
                <span
                  className={`font-medium text-sm sm:text-base transition-colors duration-300
                    ${selectedCategory === category
                      ? "text-indigo-600"
                      : "text-gray-600 dark:text-gray-300 hover:text-indigo-600"}`}
                >
                  {category.toUpperCase()}
                </span>

                {/* Animated Underline */}
                {selectedCategory === category && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute left-0 -bottom-2 h-0.5 w-full bg-gradient-to-r from-indigo-600 to-purple-500 rounded"
                  />
                )}
              </div>
            ))}

          </div>

          {/* ===== Sort Dropdown ===== */}
          <div className="w-full lg:w-auto">
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="w-full lg:w-auto px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
            >
              <option value="default">Sort: Default</option>
              <option value="low-high">Price: Low → High</option>
              <option value="high-low">Price: High → Low</option>
            </select>
          </div>

        </div>

        {/* ===== Products Grid ===== */}
        <motion.div
          key={selectedCategory + sortOption}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid gap-6
                     grid-cols-1
                     sm:grid-cols-2
                     md:grid-cols-3
                     lg:grid-cols-4"
        >
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 dark:text-gray-400 text-lg">
              No products found.
            </p>
          )}
        </motion.div>

      </section>
    </div>
  );
}

export default Home;