import { useEffect, useState } from "react";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa6";
import { toast } from "react-toastify";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const cart = localStorage.getItem("cartItems");
    setCartItems(cart ? JSON.parse(cart) : []);
  }, []);

  const quantities = cartItems.reduce((acc, item) => {
    acc[item.product] = item.quantity;
    return acc;
  }, {});

  const updateQuantity = (productId, quantity) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.product === productId
          ? { ...item, quantity: Math.max(1, quantity) }
          : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.product !== productId));
    toast.info("Produit supprimé du panier");
  };

  const total = cartItems.reduce((sum, item) => {
    const product = item.product_data || {}; // si API renvoie les infos du produit
    return sum + (product.price || 0) * item.quantity;
  }, 0);

  return (
    <div className="container mx-auto mt-20 px-4">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Votre Panier
      </h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          Votre panier est vide.
        </p>
      ) : (
        <>
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.product}
                className="flex items-center gap-4 bg-white shadow-md rounded-xl p-4"
              >
                <img
                  src={item.product_data?.image}
                  alt={item.product_data?.title}
                  className="w-28 h-28 object-contain"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-semibold">
                    {item.product_data?.title}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    ${item.product_data?.price}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.product, quantities[item.product] - 1)
                    }
                    className="bg-gray-200 px-2 py-1 rounded"
                  >
                    <FaMinus />
                  </button>
                  <input
                    type="number"
                    value={quantities[item.product]}
                    min="1"
                    onChange={(e) =>
                      updateQuantity(item.product, Number(e.target.value))
                    }
                    className="w-14 text-center border border-gray-300 rounded"
                  />
                  <button
                    onClick={() =>
                      updateQuantity(item.product, quantities[item.product] + 1)
                    }
                    className="bg-gray-200 px-2 py-1 rounded"
                  >
                    <FaPlus />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.product)}
                  className="text-red-500 text-xl"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="text-right mt-6">
            <p className="text-xl font-bold">
              Total : <span className="text-blue-600">${total.toFixed(2)}</span>
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
