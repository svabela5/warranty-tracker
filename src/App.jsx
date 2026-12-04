import { Routes, Route, Navigate } from "react-router";
import SellersPage from "./pages/SellersPage";
import AssetsPage from "./pages/AssetsPage";

export default function App() {
  return (
    <div>
      <h1>Warranty Tracker</h1>

      <Routes>
        <Route path="/" element={<Navigate to="/assets" replace />} />
        <Route path="/assets" element={<AssetsPage />} />
        <Route path="/sellers" element={<SellersPage />} />
      </Routes>
    </div>
  );
}
