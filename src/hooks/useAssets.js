import { useState, useEffect } from "react";
import { loadAssets, saveAssets } from "../data/assetsStorage";

export function useAssets() {
  const [assets, setAssets] = useState(() => loadAssets());

  useEffect(() => {
    saveAssets(assets);
  }, [assets]);

  function addAsset(asset) {
    setAssets([...assets, { ...asset, id: crypto.randomUUID() }]);
  }

  function deleteAsset(id) {
    setAssets(assets.filter((a) => a.id !== id));
  }

  return { assets, addAsset, deleteAsset };
}