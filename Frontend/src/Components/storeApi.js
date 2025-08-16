// src/storeApi.js
import api from "./api";

export const getProducts = () => {
  return api.get("products/");
};

export const getCarts = () => {
  return api.get("cartItem/");
};

export const getCart = () => {
  return api.get("cart/");
};

export const addToCart = (productId) => {
  return api.post("cart/add/", { product_id: productId });
};

export const updateCarts = (data) => {
  return api.post("/cart/update/", {
    cartItems: data.cartItems,
    name: data.name,
    address: data.address,
    phone: data.phone
  });
};
