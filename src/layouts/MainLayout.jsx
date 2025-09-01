import { Link, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-gray-800 text-white p-4 flex justify-between">
        <h1 className="font-bold">My Shop</h1>
        <div className="space-x-4">
          <Link to="/products" className="hover:underline">
            Products
          </Link>
          <Link to="/cart" className="hover:underline">
            Cart
          </Link>
        </div>
      </nav>

      {/* Contenido dinámico */}
      <main className="flex-1 p-4">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-center p-2 text-sm">
        © 2025 My Shop
      </footer>
    </div>
  );
}
