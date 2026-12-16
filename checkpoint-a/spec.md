import { findAllOrders, findOrderById } from "./orders-db.js";

export async function loadOrders() {
  return await findAllOrders();
}

export function myOrders(orders) {
  return orders.filter(
    (order) => order.city === "Giza" && order.status === "pending"
  );
}

export function summarize(orders) {
  return orders.reduce((max, order) => Math.max(max, order.price), 0);
}

export async function describeOrder(id) {
  try {
    const { item, quantity, student } = await findOrderById(id);
    return `${item} x${quantity} ordered by ${student}`;
  } catch (error) {
    return `Order ${id} not found`;
  }
}

export function toJsonLines(orders) {
  const picked = orders.map(({ item, price }) => ({ item, price }));
  return JSON.stringify(picked);
}