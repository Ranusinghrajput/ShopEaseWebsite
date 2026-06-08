import { useParams } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/cart-context";
import ProductCard from "../components/ProductCard";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="pt-24 text-center text-xl">
        Product not found
      </div>
    );
  }

  // Related Products (exclude current product)
  const relatedProducts = products
    .filter(p => p.id !== Number(id))
    .slice(0, 4);

  return (
    <div className="pt-24 min-h-screen bg-gray-100">

      {/* ===== Main Product Section ===== */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">

        {/* Product Image */}
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="rounded-xl shadow-lg w-full max-w-md"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold">
            {product.title}
          </h1>

          <p className="text-indigo-600 text-2xl font-semibold mt-4">
            ₹ {product.price}
          </p>

          <p className="text-gray-600 mt-6">
            Premium quality product with modern design and comfort.
            Perfect choice for everyday use.
          </p>

          <button
            onClick={() => addToCart(product)}
            className="mt-8 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Add to Cart
          </button>
        </div>

      </div>

      {/* ===== Related Products Section ===== */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8">
          Related Products
        </h2>

        <div className="grid gap-8
                        grid-cols-1
                        sm:grid-cols-2
                        md:grid-cols-3
                        lg:grid-cols-4">

          {relatedProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>
      </div>

    </div>
  );
}

export default ProductDetails;
