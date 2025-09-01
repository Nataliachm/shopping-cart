import React, { useReducer } from "react";
import ProductsContext from "../context/ProductContex";
import Products from "../pages/Products";

export const actionTypes = {
  ADD_PRODUCTS: "ADD_PRODUCTS",
  ADD_TO_CART: "ADD_TO_CART",
  DELETE_FROM_CART: "DELETE_FROM_CART"
};

const initialProducts = [];
function reducer(products, action) {
  switch (action.type) {
    case actionTypes.ADD_PRODUCTS:
      return action.payload.map((product) => ({ ...product, inCart: 0 }));
    case actionTypes.ADD_TO_CART:
      return products.map((product) =>
        product.id === action.payload.id
          ? { ...product, inCart: product.inCart + 1 }
          : product
      );
    case actionTypes.DELETE_FROM_CART:
      return products.map((product) =>
        product.id === action.payload.id
          ? { ...product, inCart: product.inCart - 1 }
          : product
      );
  }
}
export const ProductsContextProvider = ({ children }) => {
  const [products, dispatch] = useReducer(reducer, initialProducts);

  return (
    <ProductsContext.Provider value={{ products, dispatch }}>
      {children}
    </ProductsContext.Provider>
  );
};
