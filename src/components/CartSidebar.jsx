import { useContext } from "react";
import { CartContext } from "../context/cart-context";

import { motion } from "framer-motion";
import { FiX } from "react-icons/fi";

function CartSidebar({ isOpen, setIsOpen }) {
  const { cart, totalPrice,  increaseQty, decreaseQty } =
    useContext(CartContext);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg z-50 p-6 flex flex-col"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold">Your Cart</h2>
          <FiX
            className="text-2xl cursor-pointer"
            onClick={() => setIsOpen(false)}
          />
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto space-y-4">
          {cart.length === 0 && <p className="text-gray-500">Cart is empty</p>}

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex gap-3 items-center border-b pb-3"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 object-cover rounded"
              />

              <div className="flex-1">
                <h4 className="text-sm font-semibold">{item.title}</h4>
                <p className="text-indigo-600 text-sm">
                  ₹ {item.price * item.quantity}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="px-2 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t pt-4">
          <p className="font-bold text-lg">Total: ₹ {totalPrice}</p>

          <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
            Checkout
          </button>
        </div>
      </motion.div>
    </>
  );
}

export default CartSidebar;
