import { Product } from '../entities/product.entity';

export type DiscountedProduct = Product & {
  discountPercent: number;
  discountedPrice: number;
};
