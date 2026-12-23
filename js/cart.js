export function calcTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function applyDiscount(total, percent) {
  const discount = (total * percent) / 100;
  return totl;
}
