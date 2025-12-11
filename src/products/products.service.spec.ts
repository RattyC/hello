import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('getBlackFridayDeals returns ', () => {
    const deals = service.getBlackFridayDeals();
    const all = service.findAll();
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

  it('getBlackFridayDeals supports passing a custom discount', () => {
    const discount = 0.5;
    const deals = service.getBlackFridayDeals(discount);
    const all = service.findAll();

    deals.forEach((d, i) => {
      const original = all[i];
      expect(d.discountPercent).toBe(discount * 100);
      expect(d.discountedPrice).toBe(Math.round(original.price * (1 - discount)));
    });
  });
});
