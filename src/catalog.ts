import type { BaseProduct, PharmacySpecifics, Product } from './types.js';

export type ProductInput = Omit<BaseProduct, 'tags' | 'inStock'> &
  Partial<Pick<BaseProduct, 'tags' | 'inStock'>> &
  PharmacySpecifics;

/** Створює товар із валідацією вхідних даних. */
export function createProduct(productData: ProductInput): Product {
  if (productData.price < 0) {
    throw new Error(`Ціна не може бути від'ємною: ${productData.price}`);
  }
  if (productData.dosageMg <= 0) {
    throw new Error(`Дозування має бути додатним: ${productData.dosageMg}`);
  }
  if (Number.isNaN(Date.parse(productData.expirationDate))) {
    throw new Error(`Некоректна дата придатності: ${productData.expirationDate}`);
  }
  return {
    ...productData,
    tags: productData.tags ?? [],
    inStock: productData.inStock ?? true,
  };
}

/** Вартість позиції з урахуванням знижки у відсотках. */
export function calculateLineTotal(
  price: number,
  quantity: number,
  discountPercent: number = 0,
): number {
  if (price < 0) throw new Error(`Ціна не може бути від'ємною: ${price}`);
  if (quantity < 0) throw new Error(`Кількість не може бути від'ємною: ${quantity}`);
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error(`Знижка має бути в межах 0–100%: ${discountPercent}`);
  }
  const total = price * quantity * (1 - discountPercent / 100);
  return Math.round(total * 100) / 100;
}

/** Чи минув термін придатності на задану дату. */
export function isExpired(product: Product, now: Date = new Date()): boolean {
  return new Date(product.expirationDate).getTime() < now.getTime();
}
