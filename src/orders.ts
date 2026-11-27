import { calculateLineTotal } from './catalog.js';
import type { CartItem, DeliveryMethod, Order, OrderStatus } from './types.js';

export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce(
    (sum, item) => sum + calculateLineTotal(item.product.price, item.quantity),
    0,
  );
}

let orderCounter = 0;

export function createOrder(
  customerEmail: string,
  items: CartItem[],
  delivery: DeliveryMethod,
): Order {
  const now = new Date();
  orderCounter += 1;
  return {
    orderId: `ord-${String(orderCounter).padStart(5, '0')}-${now.getTime().toString(36)}`,
    customerEmail,
    items,
    status: 'pending',
    delivery,
    createdAt: now,
    updatedAt: now,
  };
}

/** Чиста функція: повертає новий об'єкт замовлення. */
export function updateOrderStatus(order: Order, newStatus: OrderStatus): Order {
  if (order.status === 'cancelled' || order.status === 'delivered') {
    throw new Error(
      `Неможливо змінити статус замовлення зі стану '${order.status}' на '${newStatus}'`,
    );
  }
  return { ...order, status: newStatus, updatedAt: new Date() };
}

/** Безпечна обробка невідомих даних (type narrowing). */
export function validateCustomerInput(input: unknown): string {
  if (typeof input !== 'string') {
    throw new TypeError(`Очікувався рядок, отримано: ${typeof input}`);
  }
  const cleaned = input.trim();
  if (cleaned.length === 0) {
    throw new Error('Рядок не може бути порожнім');
  }
  if (!cleaned.includes('@')) {
    throw new Error(`Некоректний email (немає символу @): ${cleaned}`);
  }
  return cleaned;
}
