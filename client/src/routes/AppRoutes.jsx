import { Route, Routes } from "react-router";
import { useEffect, useState, useCallback } from "react";
import MainLayout from "../layouts/MainLayout";
import HomePage from "../pages/customer/Home/Home";
import Carts from "../pages/customer/Cart/Cart";
import Checkout from "../pages/customer/Checkout/Checkout";
import Order from "../pages/customer/Order/Order.jsx";
import Tracking from "../pages/customer/Tracking.jsx";
import Signup from "../pages/customer/Signup";
import Login from "../pages/customer/Login";
import { fetchProducts } from "../services/productServices";
import ProtectedRoute from "../components/ProtectedRoute.jsx";
import ProductManagment from "../pages/admin/ProductManagment.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";
import Dashbord from "../pages/admin/Dashbord.jsx";
import AdminOrder from "../pages/admin/AdminOrder.jsx";
import Customers from "../pages/admin/Customers.jsx";
function AppRoute() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [search, setSearch] = useState("");

  function handleSelectedCategory(category) {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
    setSelectedCategory(category);
  }
  function handleInputSearch(input) {
    setSearch(input);
  }
  const loadCartsAndProducts = useCallback(async () => {
    try {
      const product = await fetchProducts(selectedCategory, search);

      setProducts(product?.products || []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, search]);
  useEffect(() => {
    async function callLoadProduct() {
      await loadCartsAndProducts();
    }
    callLoadProduct();
  }, [loadCartsAndProducts]);

  return (
    <Routes>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashbord products={products} />} />
        <Route
          path="products"
          element={
            <ProductManagment
              products={products}
              loadCartsAndProducts={loadCartsAndProducts}
            />
          }
        />
        <Route path="orders" element={<AdminOrder />} />
        <Route path="users" element={<Customers />} />
      </Route>

      <Route
        path="/"
        element={<MainLayout handleInputSearch={handleInputSearch} />}
      >
        <Route
          index
          element={
            <HomePage
              handleSelectedCategory={handleSelectedCategory}
              products={products}
              loading={loading}
            />
          }
        />
        <Route element={<ProtectedRoute allowedRoles={["CUSTOMER"]} />}>
          <Route path="carts" element={<Carts />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="orders" element={<Order />} />
          <Route path="tracking" element={<Tracking />} />
        </Route>

        <Route path="signup" element={<Signup />} />
        <Route path="login" element={<Login />} />
      </Route>
    </Routes>
  );
}
export default AppRoute;
