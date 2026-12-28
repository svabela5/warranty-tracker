import { parseDate } from "./dates";

export function getWarrantyEnd(asset) {
  if (!asset.warrantyMonths) return null;
  const end = parseDate(asset.purchaseDate);
  end.setMonth(end.getMonth() + Number(asset.warrantyMonths));
  return end;
}

export function getWarrantyStatus(end) {
  if (!end) return { label: "No warranty", color: "gray" };
  const daysLeft = Math.ceil((end - new Date()) / (1000 * 60 * 60 * 24));
  if (daysLeft < 0) return { label: "Expired", color: "red" };
  if (daysLeft <= 30) return { label: `${daysLeft} days left`, color: "orange" };
  return { label: `${daysLeft} days left`, color: "green" };
}