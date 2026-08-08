import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/css/login.css";
import Register from "./pages/Register";
import Login from "./pages/Login";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PageNotFound from "./components/PageNotFound";
import Home from "./pages/users/Home";
import Products from "./pages/users/Product";
import Cart from "./pages/users/Cart";
import About from "./pages/users/About";
import Profile from "./pages/users/Profile";
import Logout from "./pages/Logout";
import VendorDashboard from "./pages/vendor/VendorDashboard";
import VendorProfile from "./pages/vendor/VendorProfile";
import Orders from "./pages/vendor/Orders";
import AddProduct from "./pages/vendor/AddProduct";
import ViewProduct from "./pages/vendor/ViewProducts";
import VendorProtectedRoute from "./components/VendorProtectedRoute";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />

        {/* user routes */}
        <Route path="home" element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="cart" element={<Cart />} />
        <Route path="about" element={<About />} />
        <Route path="profile" element={<Profile />} />
        <Route path="logout" element={<Logout />} />
        <Route path="*" element={<PageNotFound />} />

        {/* vendor routes */}

        <Route path="dashboard" element={<VendorProtectedRoute><VendorDashboard /></VendorProtectedRoute>} />
        <Route path="vendorprofile" element={<VendorProfile />} />
        <Route path="orders" element={<Orders />} />
        <Route path="addProduct" element={<AddProduct />} />
        <Route path="viewProduct" element={<ViewProduct />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App