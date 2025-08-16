import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaCartShopping, FaFacebook } from "react-icons/fa6";
import { getCarts } from "./storeApi";

const Navbar = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    getCarts()
      .then((res) => setCartItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/50 backdrop-blur-md shadow-md z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-gray-800">Mon Shop</div>

        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-blue-600">
              About
            </Link>
          </li>
          <li>
            <Link to="/services" className="hover:text-blue-600">
              Services
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </li>
        </ul>

        <div className="flex flex-wrap">
          <Link to="/login">Login</Link>
          <Link>
            <FaFacebook size={22} className="mx-2" />
          </Link>
          <Link to="/cart" className="relative">
            <FaCartShopping size={22} className="mx-2 " />
            <span className="absolute bottom-2 left-7 bg-red-500 hover:bg-red-600 rounded-full text-sm px-1 text-white">
              {cartItems.length}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
