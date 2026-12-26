export function isValid(raw) {
  if (typeof raw !== "string" || raw.trim() === "") return false;
  const quantity = Number(raw);
  return Number.isInteger(quantity) && quantity >= 1 && quantity <= 10;
}

export function finalPrice(item, quantity) {
  const subtotal = item.amount * quantity;
  return subtotal >= 50 ? subtotal * 0.9 : subtotal;
}
