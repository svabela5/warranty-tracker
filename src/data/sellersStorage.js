import { request } from "./api";

export function list() {
  return request("sellers");
}

export function create(seller) {
  return request("sellers", { method: "POST", body: JSON.stringify(seller) });
}

export function update(seller) {
  return request(`sellers/${seller.id}`, { method: "PUT", body: JSON.stringify(seller) });
}

export function remove(id) {
  return request(`sellers/${id}`, { method: "DELETE" });
}