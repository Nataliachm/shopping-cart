import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Product } from "../components/Product";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import ProductsContext from "../context/ProductContex";
import { actionTypes } from "../providers/ProductsContextProvider";

function fetchProducts() {
  return axios.get("https://fakestoreapi.com/products").then((res) => res.data);
}

export default function Products() {
  const { products, dispatch } = useContext(ProductsContext);
  // const [data, setData] = useState(undefined);
  // const [isPending, setIsPending] = useState(false);
  // const [isError, setIsError] = useState(false);
  // const [error, setError] = useState(null);

  // useEffect(() => {
  //   if (products.length > 0) return;
  //   setIsPending(true);
  //   axios
  //     .get("https://fakestoreapi.com/products")
  //     .then((res) => {
  //       setIsPending(false);
  //       setData(res.data);
  //     })
  //     .catch((error) => {
  //       setError(error);
  //       setIsPending(false);
  //       setIsError(true);
  //     });
  // }, [products.length]);

  const { isPending, isError, data, error } = useQuery({
    queryKey: ["Products"],
    queryFn: fetchProducts,
    enabled: products.length === 0
  });

  useEffect(() => {
    if (data && products.length === 0) {
      dispatch({ type: actionTypes.ADD_PRODUCTS, payload: data });
    }
  }, [data, dispatch, products.length]);

  if (isPending) {
    return <span>Loading...</span>;
  }

  if (isError) {
    return <span>Error: {error.message}</span>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Products Page</h2>
      <div className="flex flex-wrap gap-6 justify-center">
        {products.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
