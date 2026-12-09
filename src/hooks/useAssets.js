import { useState, useEffect } from "react";
import * as assetsApi from "../data/assetsStorage";

export function useAssets() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    assetsApi
      .list()
      .then(setAssets)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function addAsset(asset) {
    const created = await assetsApi.create(asset);
    setAssets((prev) => [...prev, created]);
  }

  async function updateAsset(asset) {
    const saved = await assetsApi.update(asset);
    setAssets((prev) => prev.map((a) => (a.id === saved.id ? saved : a)));
  }

  async function deleteAsset(id) {
    await assetsApi.remove(id);
    setAssets((prev) => prev.filter((a) => a.id !== id));
  }

  return { assets, loading, error, addAsset, updateAsset, deleteAsset };
}
