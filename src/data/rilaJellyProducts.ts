import { AdminId, Product } from '../types';

export const rilaJellyProducts: Product[] = [
  {
    product_id: 'RILA-JELLY-ORANGE',
    barcode: '0789889566103',
    product_name: 'Jelly Orange',
    category: 'Jelly & Sweets',
    price: 300,
    original_price: 300,
    discount: 0,
    stock: 0,
    admin_owner: 'admin1' as AdminId,
    description: 'RILA jelly sweets, orange flavor.',
    rating: 0,
    reviews_count: 0,
    specifications: { pack_contents: '60 pieces', mrp: 'INR 300' },
    featured: false
  },
  {
    product_id: 'RILA-JELLY-TAMARIND',
    barcode: '0789889566103',
    product_name: 'Jelly Tamarind',
    category: 'Jelly & Sweets',
    price: 300,
    original_price: 300,
    discount: 0,
    stock: 0,
    admin_owner: 'admin1' as AdminId,
    description: 'RILA jelly sweets, tamarind flavor.',
    rating: 0,
    reviews_count: 0,
    specifications: { pack_contents: '60 pieces', mrp: 'INR 300' },
    featured: false
  },
  {
    product_id: 'RILA-JELLY-MANGO',
    barcode: '0789889566103',
    product_name: 'Jelly Mango',
    category: 'Jelly & Sweets',
    price: 300,
    original_price: 300,
    discount: 0,
    stock: 0,
    admin_owner: 'admin1' as AdminId,
    description: 'RILA jelly sweets, mango flavor.',
    rating: 0,
    reviews_count: 0,
    specifications: { pack_contents: '60 pieces', mrp: 'INR 300' },
    featured: false
  }
];