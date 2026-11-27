# Практична робота № 2 — Базові засоби системи типів TypeScript

**Виконала:** Гільманова Орина Артемівна, група КН-43
**Варіант 5:** онлайн-аптека (`dosageMg`, `isPrescriptionRequired`, `expirationDate`; доставка `certified\_courier` | `pharmacy\_pickup`)

## Запуск

```bash
npm install
npm run check   # перевірка типів (tsc --noEmit)
npm start       # tsx src/index.ts
```

## Структура

* `src/types.ts` — `EntityId`, `BaseProduct`, `Product`, `OrderStatus`, `DeliveryMethod`, `CartItem`, `Order` (intersection), `PaymentDetails` (discriminated union)
* `src/catalog.ts` — `createProduct`, `calculateLineTotal`
* `src/orders.ts` — `createOrder`, `updateOrderStatus`, `validateCustomerInput` (type narrowing)
* `src/payments.ts` — `isCreditCardPayment` (type guard), `maskCardNumber`, `processPayment` (exhaustiveness check через `never`)
* `src/index.ts` — демонстрація роботи

## 

