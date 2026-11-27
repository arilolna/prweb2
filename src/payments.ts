import type { CreditCardPayment, PaymentDetails } from './types.js';

export function isCreditCardPayment(payment: PaymentDetails): payment is CreditCardPayment {
  return payment.type === 'card';
}

export function maskCardNumber(payment: PaymentDetails): string {
  if (isCreditCardPayment(payment)) {
    const digits = payment.cardNumber.replace(/\D/g, '');
    return `**** **** **** ${digits.slice(-4)}`;
  }
  return 'Не вимагає маскування';
}

export function processPayment(payment: PaymentDetails, amount: number): string {
  switch (payment.type) {
    case 'card':
      return `Успішно списано ${amount} грн з картки платника ${payment.cardHolder}.`;
    case 'cash':
      return payment.cashAmountToPay > amount
        ? `Підготувати решту: ${payment.cashAmountToPay - amount} грн (з ${payment.cashAmountToPay} грн).`
        : `Оплата готівкою при отриманні: ${amount} грн (точна сума).`;
    case 'online_service':
      return `Авторизацію через ${payment.serviceName} підтверджено (ref: ${payment.transactionRef}), сума ${amount} грн.`;
    default: {
      const _exhaustiveCheck: never = payment;
      throw new Error(`Непідтримуваний спосіб оплати: ${JSON.stringify(_exhaustiveCheck)}`);
    }
  }
}
