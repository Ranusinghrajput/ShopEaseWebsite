import { useContext } from "react";
import { CartContext } from "../context/cart-context";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 flex flex-col overflow-hidden w-full">

      <Link to={`/product/${product.id}`} className="w-full h-48 sm:h-52 md:h-56 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition duration-300 hover:scale-105"
        />
      </Link>

      <div className="p-4 flex flex-col flex-1">

        <Link to={`/product/${product.id}`}>
          <h2 className="text-base sm:text-lg font-semibold line-clamp-2 hover:text-indigo-600 transition">
            {product.title}
          </h2>
        </Link>

        <p className="text-indigo-600 font-bold mt-2 text-base sm:text-lg">
          ₹ {product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-auto bg-gradient-to-r from-indigo-600 to-purple-500 text-white py-2 rounded-xl hover:opacity-90 transition"
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
}

export default ProductCard;
