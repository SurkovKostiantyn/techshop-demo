import { calcTotal, countItems } from "./cart.js";

const items = [
  { name: "Навушники", price: 1200, quantity: 1 },
  { name: "Кабель USB-C", price: 250, quantity: 2 },
];

document.querySelector("#total").textContent = `${calcTotal(items)} грн`;
document.querySelector("#count").textContent = countItems(items);
