import { request } from "./api";

export function list() {
  return request("assets");
}

export function create(asset) {
  return request("assets", { method: "POST", body: JSON.stringify(asset) });
}

export function update(asset) {
  return request(`assets/${asset.id}`, { method: "PUT", body: JSON.stringify(asset) });
}

export function remove(id) {
  return request(`assets/${id}`, { method: "DELETE" });
}