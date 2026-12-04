import { Routes, Route, Navigate, NavLink } from "react-router";
import SellersPage from "./pages/SellersPage";
import AssetsPage from "./pages/AssetsPage";
import "./App.css";

export default function App() {
  return (
    <div>
      <h1>Warranty Tracker</h1>
      <nav>
        <NavLink to="/assets">Assets</NavLink> |{" "}
        <NavLink to="/sellers">Sellers</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/assets" replace />} />
        <Route path="/assets" element={<AssetsPage />} />
        <Route path="/sellers" element={<SellersPage />} />
      </Routes>
    </div>
  );
}
