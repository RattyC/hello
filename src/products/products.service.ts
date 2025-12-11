import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

// blackfirday ลด 30% ทุกชิ้น และแสดงสินค้าทั้งหมด รายละเอียดสินค้า + ราคาที่ลด โดยสร้าง function ของ service ขึ้นมาใหม่
@Injectable()
export class ProductsService {
  // Mock 10 products
  private products: Product[] = [
    {
      id: 1,
      name: 'iPhone 14 Pro',
      price: 39900,
      description: 'Flagship Apple smartphone',
    },
    {
      id: 2,
      name: 'Samsung Galaxy S23',
      price: 29900,
      description: 'Premium Android flagship',
    },
    {
      id: 3,
      name: 'AirPods Pro',
      price: 8990,
      description: 'Noise-cancelling earphones',
    },
    {
      id: 4,
      name: 'Dell XPS 15',
      price: 52000,
      description: 'High-performance laptop',
    },
    {
      id: 5,
      name: 'Logitech MX Master 3',
      price: 3500,
      description: 'Professional wireless mouse',
    },
    {
      id: 6,
      name: 'PS5',
      price: 16900,
      description: 'Sony PlayStation 5 console',
    },
    {
      id: 7,
      name: 'RTX 3080',
      price: 25000,
      description: 'High-end GPU for gaming',
    },
    {
      id: 8,
      name: 'MacBook Air M2',
      price: 45000,
      description: 'Lightweight Apple laptop',
    },
    {
      id: 9,
      name: 'Nintendo Switch OLED',
      price: 12900,
      description: 'Portable gaming console',
    },
    {
      id: 10,
      name: 'Sony WH-1000XM5',
      price: 11900,
      description: 'Noise cancelling headphones',
    },
  ];

  // สร้างสินค้าใหม่
  create(createProductDto: CreateProductDto): Product {
    const newId =
      this.products.length > 0
        ? Math.max(...this.products.map((p) => p.id)) + 1
        : 1;

    // เขียน field ให้ครบตาม Product เพื่อให้ TypeScript ไม่ error
    const newProduct: Product = {
      id: newId,
      name: createProductDto.name,
      price: createProductDto.price,
      description: createProductDto.description,
    };

    this.products.push(newProduct);
    return newProduct;
  }

  // ดึงสินค้าทั้งหมด
  findAll(): Product[] {
    return this.products;
  }

  // ดึงสินค้าตาม id
  findOne(id: number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }

  // Black Friday ลด 30% ทุกชิ้น + แสดงรายละเอียดสินค้า + ราคาที่ลดแล้ว
  getBlackFridayDeals(discountDecimal = 0.3): Array<
    Product & { discountPercent: number; discountedPrice: number }
  > {
    const normalizedDiscount =
      typeof discountDecimal === 'number' && !Number.isNaN(discountDecimal)
        ? discountDecimal
        : 0.3;

    const discountPercent = Number(
      (normalizedDiscount * 100).toFixed(0), // 30
    );

    return this.products.map((p) => ({
      ...p,
      discountPercent,
      discountedPrice: Math.round(p.price * (1 - normalizedDiscount)),
    }));
  }

  // แก้ไขสินค้า
  update(id: number, updateProductDto: UpdateProductDto): Product | null {
    const productIndex = this.products.findIndex(
      (product) => product.id === id,
    );
    if (productIndex !== -1) {
      const updatedProduct: Product = {
        ...this.products[productIndex],
        ...updateProductDto,
      };
      this.products[productIndex] = updatedProduct;
      return updatedProduct;
    }
    return null;
  }

  // ลบสินค้า
  remove(id: number): { deleted: boolean } {
    const productIndex = this.products.findIndex(
      (product) => product.id === id,
    );
    if (productIndex !== -1) {
      this.products.splice(productIndex, 1);
      return { deleted: true };
    }
    return { deleted: false };
  }
}
