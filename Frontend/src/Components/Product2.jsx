import React, { useEffect, useState } from "react";
import { FaCartPlus } from "react-icons/fa";
import { addToCart, getProducts } from "./api";

const Product = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
      getProducts() 
      .then((res) => setProducts(res.data)) 
      .catch((err)=>console.error (err));
    }, []);

  const handleAddToCart = (productId) => {
    addToCart(productId)
    .then(()=>alert ('Added to cart'))
    .catch(()=>alert ('Connect before add a cart'))
  };

  return (
    <div className="container mx-auto mt-20 text-center">
      <h1 className="m-5 text-3xl font-bold">Produits</h1>
      <div
        id="product-container"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4 mx-auto"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="rounded shadow w-full h-[60vh] text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg"
          >
            <div className="bg-gray-50 h-50 p-4">
              <img
                src={product.image}
                alt={product.title}
                className="mx-auto h-40 mb-2 object-contain"
              />
            </div>
            <div className="bg-white w-full h-[30vh] p-4">
              <h3 className="text-lg font-bold mb-2">
                {product.title.slice(0, 20)}
              </h3>
              <div className="flex flex-wrap justify-between">
                <p className="text-blue-600 font-bold text-[16px]">
                  {" "}
                  ${product.price}
                </p>
                <button
                  className="bg-red-600 hover:bg-red-600 rounded text-amber-200 p-2 cursor-pointer"
                  onClick={() =>
                    handleAddToCart(product.id)
                    // cartItems.some((item) => item === product.id)
                    //   ? toast("Product exist in your cart!")
                    //   : (setCartItems((prev) => [...prev, product.id]),
                    //     setQuantities((prev) => ({
                    //       ...prev,
                    //       [product.id]: (prev[product.id] || 0) + 1,
                    //     })))
                  }
                >
                  <FaCartPlus />
                </button>
              </div>
              <p className="text-gray-600 text-[14px] mt-2">
                {product.description.slice(0, 50)}...
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
