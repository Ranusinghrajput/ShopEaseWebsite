import { FiFacebook, FiInstagram, FiTwitter, FiGithub } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 transition-colors duration-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">

        {/* Top Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div>
            <h2
              onClick={() => navigate("/")}
              className="text-2xl font-bold text-indigo-600 cursor-pointer"
            >
              ShopEase
            </h2>
            <p className="mt-4 text-gray-600 dark:text-gray-400 text-sm">
              Your one-stop lifestyle store for fashion, electronics,
              fitness, and more.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li onClick={() => navigate("/")} className="hover:text-indigo-600 cursor-pointer">Home</li>
              <li className="hover:text-indigo-600 cursor-pointer">Products</li>
              <li className="hover:text-indigo-600 cursor-pointer">About</li>
              <li className="hover:text-indigo-600 cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Categories
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
              <li>Fashion</li>
              <li>Electronics</li>
              <li>Accessories</li>
              <li>Home</li>
              <li>Fitness</li>
            </ul>
          </div>

          {/* Social Icons */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Follow Us
            </h3>

            <div className="flex gap-4 text-gray-600 dark:text-gray-400 text-xl">
              <FiFacebook className="cursor-pointer hover:text-indigo-600 transition" />
              <FiInstagram className="cursor-pointer hover:text-indigo-600 transition" />
              <FiTwitter className="cursor-pointer hover:text-indigo-600 transition" />
              <FiGithub className="cursor-pointer hover:text-indigo-600 transition" />
            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="mt-10 border-t border-gray-300 dark:border-gray-700 pt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} ShopEase. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;