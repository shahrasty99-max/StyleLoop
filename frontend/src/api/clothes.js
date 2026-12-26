import { api } from "./client";

export function getClothes(search = "") {
  return api(`/clothes?search=${encodeURIComponent(search)}`);
}

export function createCloth(data) {
  return api("/clothes", { method: "POST", body: data });
}

export function updateCloth(id, data) {
  return api(`/clothes/${id}`, { method: "PUT", body: data });
}

export function deleteCloth(id) {
  return api(`/clothes/${id}`, { method: "DELETE" });
}