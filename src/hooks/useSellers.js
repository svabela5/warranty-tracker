import { useState, useEffect } from "react";
import * as sellersApi from "../data/sellersStorage";

export function useSellers() {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    sellersApi
      .list()
      .then(setSellers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function addSeller(seller) {
    const created = await sellersApi.create(seller);
    setSellers((prev) => [...prev, created]);
  }

  async function updateSeller(seller) {
    const saved = await sellersApi.update(seller);
    setSellers((prev) => prev.map((s) => (s.id === saved.id ? saved : s)));
  }

  async function deleteSeller(id) {
    await sellersApi.remove(id);
    setSellers((prev) => prev.filter((s) => s.id !== id));
  }

  return { sellers, loading, error, addSeller, updateSeller, deleteSeller };
}