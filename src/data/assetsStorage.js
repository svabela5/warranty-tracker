const KEY = "assets";

export function loadAssets() {
  const saved = localStorage.getItem(KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

export function saveAssets(assets) {
  localStorage.setItem(KEY, JSON.stringify(assets));
}
