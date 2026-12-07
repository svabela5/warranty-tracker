import { useState, useEffect } from "react";
import { loadSellers, saveSellers } from "../data/sellersStorage";

export function useSellers() {
  const [sellers, setSellers] = useState(() => loadSellers());

  useEffect(() => {
    saveSellers(sellers);
  }, [sellers]);

  function addSeller(seller) {
    setSellers([...sellers, { ...seller, id: crypto.randomUUID() }]);
  }

  function deleteSeller(id) {
    setSellers(sellers.filter((s) => s.id !== id));
  }

  function updateSeller(updated) {
    setSellers(sellers.map((s) => (s.id === updated.id ? updated : s)));
  }

  return { sellers, addSeller, updateSeller, deleteSeller };
}
