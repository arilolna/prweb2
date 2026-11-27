// ===== Рівень 1: базові типи =====
export type EntityId = string | number;

export interface BaseProduct {
  readonly id: EntityId;
  title: string;
  price: number;
  description?: string;
  tags: string[];
  inStock: boolean;
}

// Специфіка варіанта 5 (онлайн-аптека)
export interface PharmacySpecifics {
  dosageMg: number;
  isPrescriptionRequired: boolean;
  expirationDate: string; // формат YYYY-MM-DD
}

export type Product = BaseProduct & PharmacySpecifics;

// ===== Рівень 2: замовлення =====
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

// Способи доставки варіанта 5
export type DeliveryMethod = 'certified_courier' | 'pharmacy_pickup';

export interface CartItem {
  product: Product;
  quantity: number;
}

export type TimestampMetadata = { readonly createdAt: Date; updatedAt: Date };

export type Order = {
  readonly orderId: string;
  customerEmail: string;
  items: CartItem[];
  status: OrderStatus;
  delivery: DeliveryMethod;
} & TimestampMetadata;

// ===== Рівень 3: способи оплати (discriminated union) =====
export interface CreditCardPayment {
  type: 'card';
  cardNumber: string;
  cardHolder: string;
  cvv: string;
}

export interface CashOnDeliveryPayment {
  type: 'cash';
  cashAmountToPay: number;
}

export interface OnlineServicePayment {
  type: 'online_service';
  serviceName: 'ApplePay' | 'GooglePay';
  transactionRef: string;
}

export type PaymentDetails = CreditCardPayment | CashOnDeliveryPayment | OnlineServicePayment;
