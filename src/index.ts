import { calculateLineTotal, createProduct } from './catalog.js';
import {
  calculateCartTotal,
  createOrder,
  updateOrderStatus,
  validateCustomerInput,
} from './orders.js';
import { maskCardNumber, processPayment } from './payments.js';
import type { CartItem, PaymentDetails } from './types.js';

console.log('=== СИСТЕМА ОБРОБКИ ЗАМОВЛЕНЬ (ОНЛАЙН-АПТЕКА) ===\n');

// --- Каталог ---
console.log('[Каталог товарів]');
const paracetamol = createProduct({
  id: 1,
  title: 'Парацетамол',
  price: 85,
  description: 'Жарознижувальний та знеболювальний засіб',
  tags: ['біль', 'температура'],
  dosageMg: 500,
  isPrescriptionRequired: false,
  expirationDate: '2028-05-01',
});
const amoxicillin = createProduct({
  id: 'med-2',
  title: 'Амоксицилін',
  price: 140,
  tags: ['антибіотик'],
  dosageMg: 250,
  isPrescriptionRequired: true,
  expirationDate: '2027-11-30',
});

for (const p of [paracetamol, amoxicillin]) {
  console.log(`- Створено товар #${p.id}: [${p.title}] - ${p.price} грн (В наявності: ${p.inStock ? 'так' : 'ні'})`);
  console.log(
    `  Специфікації: Дозування: ${p.dosageMg} мг, Рецепт: ${p.isPrescriptionRequired ? 'потрібен' : 'не потрібен'}, Придатний до: ${p.expirationDate}`,
  );
}

// --- Кошик ---
console.log('\n[Формування кошика]');
const cart: CartItem[] = [
  { product: paracetamol, quantity: 2 },
  { product: amoxicillin, quantity: 1 },
];
cart.forEach((item, i) => {
  const line = calculateLineTotal(item.product.price, item.quantity);
  console.log(`${i + 1}. ${item.product.title} x ${item.quantity} = ${line} грн`);
});
const total = calculateCartTotal(cart);
console.log(`Загальна вартість замовлення: ${total} грн`);

// --- Замовлення ---
console.log('\n[Створення замовлення]');
const email = validateCustomerInput('  customer@example.com ');
let order = createOrder(email, cart, 'certified_courier');
console.log(`Замовлення ID: ${order.orderId}`);
console.log(`Клієнт: ${order.customerEmail}`);
console.log(`Доставка: ${order.delivery}`);
console.log(`Початковий статус: ${order.status}`);
console.log(`Час створення: ${order.createdAt.toISOString()}`);

// --- Життєвий цикл ---
console.log('\n[Зміна життєвого циклу]');
for (const next of ['processing', 'shipped'] as const) {
  const prev = order.status;
  order = updateOrderStatus(order, next);
  console.log(`Оновлення статусу: ${prev} -> ${order.status} (Оновлено: ${order.updatedAt.toISOString()})`);
}

// --- Обробка помилок ---
console.log('\n[Перевірка валідації]');
const attempts: Array<[string, () => unknown]> = [
  ['validateCustomerInput(42)', () => validateCustomerInput(42)],
  ['validateCustomerInput("abc")', () => validateCustomerInput('abc')],
  ['calculateLineTotal(100, -1)', () => calculateLineTotal(100, -1)],
  [
    'updateOrderStatus(cancelled -> processing)',
    () => updateOrderStatus({ ...order, status: 'cancelled' }, 'processing'),
  ],
];
for (const [label, fn] of attempts) {
  try {
    fn();
  } catch (e) {
    const name = e instanceof Error ? e.constructor.name : 'Unknown';
    console.log(`${label} -> ${name}: ${e instanceof Error ? e.message : String(e)}`);
  }
}

// --- Платежі ---
console.log('\n[Процесинг платежу]');
const payments: PaymentDetails[] = [
  { type: 'card', cardNumber: '4111 1111 1111 8821', cardHolder: 'John Doe', cvv: '123' },
  { type: 'cash', cashAmountToPay: 500 },
  { type: 'online_service', serviceName: 'GooglePay', transactionRef: 'GP-77421' },
];
for (const payment of payments) {
  console.log(`Метод оплати: ${payment.type}`);
  console.log(`Маскування: ${maskCardNumber(payment)}`);
  console.log(`Результат: ${processPayment(payment, total)}\n`);
}
