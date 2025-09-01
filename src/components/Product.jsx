import React, { useContext } from "react";
import ProductsContext from "../context/ProductContex";
import { actionTypes } from "../providers/ProductsContextProvider";

export const Product = ({ product }) => {
  const { dispatch } = useContext(ProductsContext);
  return (
    <div className="max-w-xs bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 flex flex-col items-center p-4 transition-transform hover:scale-105 hover:shadow-2xl">
      <img
        src={product.image}
        alt={product.title}
        className="w-32 h-32 object-cover rounded mb-4 border"
      />
      <h2 className="text-lg font-semibold text-gray-800 mb-1 text-center">
        {product.title}
      </h2>
      <p className="text-blue-600 font-bold text-base mb-1">{product.price}</p>
      <p className="text-gray-600 text-sm mb-2 text-center">
        {product.description}
      </p>
      <span className="inline-block bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded mb-2">
        {product.category}
      </span>
      <button
        onClick={() =>
          dispatch({
            type: actionTypes.ADD_TO_CART,
            payload: { id: product.id }
          })
        }
        className="mt-2 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded transition-colors w-full"
      >
        Add to Cart
      </button>
    </div>
  );
};
