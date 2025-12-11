import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { DiscountPercentPipe } from './pipes/discount-percent.pipe';

describe('ProductsController', () => {
  let controller: ProductsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [ProductsService],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('getBlackFridayDeals returns products with discountPercent and discountedPrice', () => {
    const deals = controller.getBlackFridayDeals();
    const all = controller['productsService'].findAll();
    expect(deals.length).toBe(all.length);

    deals.forEach((d, i) => {
      const original = all[i];
      expect(d.id).toBe(original.id);
      expect(d.name).toBe(original.name);
      expect(d.price).toBe(original.price);
      expect(d.discountPercent).toBe(30);
      expect(d.discountedPrice).toBe(Math.round(original.price * 0.7));
    });
  });

  it('getBlackFridayDeals accepts a custom discount percentage via query', () => {
    const pipe = new DiscountPercentPipe();
    const deals = controller.getBlackFridayDeals(pipe.transform('45'));
    const all = controller['productsService'].findAll();

    deals.forEach((d, i) => {
      const original = all[i];
      expect(d.discountPercent).toBe(45);
      expect(d.discountedPrice).toBe(Math.round(original.price * 0.55));
    });
  });
});
