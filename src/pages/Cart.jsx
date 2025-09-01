import { use, useContext, useEffect, useMemo, useRef } from "react";
import { CartItem } from "../components/CartItem";
import ProductsContext from "../context/ProductContex";

export default function Cart() {
  const promoInput = useRef(null);
  const { products, dispatch } = useContext(ProductsContext);

  useEffect(() => {
    // Focus the promo input on mount
    promoInput.current.focus();
  }, []);

  const inCartProducts = useMemo(
    () => products.filter((product) => product.inCart),
    [products]
  );

  return (
    <div className="max-w-2xl mx-auto bg-gray-50 p-6 rounded-xl shadow-lg mt-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Cart Page</h2>
      {inCartProducts.map((product) => (
        <CartItem key={product.id} product={product} />
      ))}
      <div className="flex justify-between items-center mt-6">
        <p className="text-lg font-semibold">
          Total: <span className="text-blue-600">$300</span>
        </p>
        <input
          ref={promoInput}
          type="text"
          placeholder="Promo Code"
          className="border border-gray-300 rounded px-3 py-1"
        />
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded transition-colors">
          Checkout
        </button>
      </div>
    </div>
  );
}
