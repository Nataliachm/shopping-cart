import React, { useContext, useState } from "react";
import ProductsContext from "../context/ProductContex";
import { actionTypes } from "../providers/ProductsContextProvider";

export const CartItem = ({ product }) => {
  const { dispatch } = useContext(ProductsContext);
  const [count, setCount] = useState(1);

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow border mb-4">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800">{product.title}</h3>
        <span className="block text-blue-600 font-bold">${product.price}</span>
        <span className="block text-gray-600 text-sm">
          Quantity: {product.inCart}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <button
          onClick={() =>
            dispatch({
              type: actionTypes.ADD_TO_CART,
              payload: { id: product.id }
            })
          }
          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
        >
          +
        </button>
        <button
          onClick={() =>
            dispatch({
              type: actionTypes.DELETE_FROM_CART,
              payload: { id: product.id }
            })
          }
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          -
        </button>
      </div>
    </div>
  );
};
