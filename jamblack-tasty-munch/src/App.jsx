import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import AddDish from "./admin/AddDish";
import Dashboard from "./admin/Dashboard";
import EditDish from "./admin/EditDish";
import AdminAuth from "./admin/AdminAuth";
import Cart from "./components/Cart";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/jamblack-admin-portal" element={<AdminAuth><AddDish /></AdminAuth>} />
        <Route path="/dashboard" element={<AdminAuth><Dashboard /></AdminAuth>} />
        <Route path="/edit-dish/:id" element={<AdminAuth><EditDish /></AdminAuth>} />
      </Routes>
      <Footer />
      <Cart />
    </Router>
  );
}