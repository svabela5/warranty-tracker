const KEY = "sellers";

export function loadSellers() {
  const saved = localStorage.getItem(KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

export function saveSellers(sellers) {
  localStorage.setItem(KEY, JSON.stringify(sellers));
}
