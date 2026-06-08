// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="pt-8 bg-gradient-to-r from-indigo-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Discover Your Perfect <span className="text-indigo-500">Style</span>
          </h1>

          <p className="mt-6 text-gray-500 text-lg">
            Shop the latest trends with amazing discounts and premium quality products.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-indigo-500 text-white px-6 py-3 rounded-lg hover:bg-indigo-500 transition">
              Shop Now
            </button>

            <button className="border border-indigo-500 text-indigo-500 px-6 py-3 rounded-lg hover:bg-indigo-100 transition">
              Explore
            </button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="flex justify-center"
        >
          <img
            src="https://images.unsplash.com/photo-1574634534894-89d7576c8259?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2hvcHBpbmd8ZW58MHx8MHx8fDA%3D"
            alt="shopping"
            className="w-full max-w-md rounded-xl shadow-lg object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
