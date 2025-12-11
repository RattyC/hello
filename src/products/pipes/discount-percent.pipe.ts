import { BadRequestException, PipeTransform } from '@nestjs/common';

/**
 * Transform a query-supplied percentage (0-100) into a decimal multiplier.
 * Throws a 400 error when the provided value isn't numeric or falls outside the range.
 */
export class DiscountPercentPipe
  implements PipeTransform<string | undefined, number | undefined>
{
  transform(value?: string): number | undefined {
    if (value === undefined || value === null || value === '') {
      return undefined;
    }

    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
      throw new BadRequestException('discount must be a numeric value');
    }

    if (parsed < 0 || parsed > 100) {
      throw new BadRequestException('discount must be between 0 and 100');
    }

    return parsed / 100;
  }
}
