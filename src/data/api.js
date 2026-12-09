export async function request(path, options = {}) {
  const res = await fetch(`api/${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Request failed (${res.status})`);
  }

  if (res.status === 204) return null;
  return res.json();
}