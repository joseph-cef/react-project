import { useEffect, useState } from "react";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa6";
import { toast } from "react-toastify";
import { getCarts, getProducts, updateCarts } from "./storeApi";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([]);

  // Infos client
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  // Charger les produits
  useEffect(() => {
    getProducts()
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Charger le panier
  useEffect(() => {
    getCarts()
      .then((res) => setCartItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Fusion panier + produits
  const productsInCart = cartItems
    .map((item) => {
      const productId =
        typeof item.product === "object" ? item.product.id : item.product;
      const productInfo = products.find((p) => p.id === productId);
      return { ...item, productInfo };
    })
    .filter((item) => item.productInfo);

  // Total
  const total = productsInCart.reduce(
    (sum, item) => sum + (item.productInfo?.price || 0) * (item.quantity || 1),
    0
  );

  // Supprimer
  const removeFromCart = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => {
        const pid =
          typeof item.product === "object" ? item.product.id : item.product;
        return pid !== productId;
      })
    );
    toast("Produit supprimé du panier");
  };

  // Modifier quantité
  const updateQuantity = (productId, quantity) => {
    setCartItems((prev) =>
      prev.map((item) => {
        const pid =
          typeof item.product === "object" ? item.product.id : item.product;
        return pid === productId ? { ...item, quantity } : item;
      })
    );
  };

  // Sauvegarder panier + infos client
  const saveCartToAPI = (e) => {
    e.preventDefault();
    updateCarts({
      cartItems: cartItems,
      name,
      address,
      phone
    })
      .then(() => toast.success("Panier mis à jour avec succès !"))
      .catch(() => toast.error("Erreur lors de la mise à jour du panier"));
  };

  return (
    <div className="container mx-auto mt-20 px-4">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Votre Panier
      </h1>

      {productsInCart.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          Votre panier est vide.
        </p>
      ) : (
        <>
          <div className="space-y-6">
            {productsInCart.map((item) => (
              <div
                key={item.productInfo.id}
                className="flex flex-col sm:flex-row items-center gap-4 bg-white shadow-md rounded-xl p-4"
              >
                <img
                  src={item.productInfo.image}
                  alt={item.productInfo.title}
                  className="w-28 h-28 object-contain"
                />

                <div className="flex-1 w-full sm:w-auto">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {item.productInfo.title}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    ${item.productInfo.price}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.productInfo.id,
                        Math.max(1, (item.quantity || 1) - 1)
                      )
                    }
                    className="bg-gray-200 text-gray-800 px-2 py-1 rounded hover:bg-gray-300"
                  >
                    <FaMinus />
                  </button>
                  <input
                    value={item.quantity || 1}
                    onChange={(e) =>
                      updateQuantity(
                        item.productInfo.id,
                        Number(e.target.value)
                      )
                    }
                    type="number"
                    min="1"
                    className="w-14 text-center border border-gray-300 rounded"
                  />
                  <button
                    onClick={() =>
                      updateQuantity(
                        item.productInfo.id,
                        (item.quantity || 1) + 1
                      )
                    }
                    className="bg-gray-200 text-gray-800 px-2 py-1 rounded hover:bg-gray-300"
                  >
                    <FaPlus />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.productInfo.id)}
                  className="text-red-500 hover:text-red-700 text-xl"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="text-right mt-6">
            <p className="text-xl font-bold text-gray-700">
              Total : <span className="text-blue-600">${total.toFixed(2)}</span>
            </p>
          </div>

          {/* Formulaire pour valider la commande */}
          <form onSubmit={saveCartToAPI} className="mt-6 space-y-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 w-full"
              placeholder="Nom complet"
              required
            />
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 w-full"
              placeholder="Adresse de livraison"
              required
            />
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 w-full"
              placeholder="Numéro de téléphone"
              required
            />
            <input
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full"
              value="Valider la commande"
            />
          </form>

          <button
            onClick={() => setCartItems([])}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg"
          >
            Vider le panier
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
