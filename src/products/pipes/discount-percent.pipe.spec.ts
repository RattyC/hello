import { DiscountPercentPipe } from './discount-percent.pipe';

describe('DiscountPercentPipe', () => {
  let pipe: DiscountPercentPipe;

  beforeEach(() => {
    pipe = new DiscountPercentPipe();
  });

  it('returns undefined when no discount provided', () => {
    expect(pipe.transform(undefined)).toBeUndefined();
    expect(pipe.transform('')).toBeUndefined();
  });

  it('converts a numeric percentage into a decimal multiplier', () => {
    expect(pipe.transform('40')).toBe(0.4);
  });

  it('throws when the value is not numeric', () => {
    expect(() => pipe.transform('abc')).toThrow('discount must be a numeric value');
  });

  it('throws when the value falls outside 0-100', () => {
    expect(() => pipe.transform('-5')).toThrow('discount must be between 0 and 100');
    expect(() => pipe.transform('150')).toThrow('discount must be between 0 and 100');
  });
});
