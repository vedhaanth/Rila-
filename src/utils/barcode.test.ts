import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeBarcode, findProductByBarcode, findProductsByBarcode } from './barcode';
import { rilaLadduProducts } from '../data/rilaLadduProducts';
import { rilaJellyProducts } from '../data/rilaJellyProducts';

test('normalizes scan codes by removing spaces and case', () => {
  assert.equal(normalizeBarcode('0 696168 522623'), '0696168522623');
});

test('matches a product by barcode even when scanned code contains spaces', () => {
  const product = {
    product_id: 'PROD-9001',
    product_name: 'Rila Coco Treat',
    barcode: '0696168522623',
    stock: 20
  };

  assert.equal(findProductByBarcode([product as any], '0 696168 522623'), product);
  assert.equal(findProductByBarcode([product as any], 'PROD-9001'), product);
});

test('ignores already selected products so they do not reappear in the scan list', () => {
  const product = {
    product_id: 'PROD-9001',
    product_name: 'Rila Coco Treat',
    barcode: '0696168522623',
    stock: 20
  };

  assert.equal(findProductByBarcode([product as any], '0 696168 522623', ['PROD-9001']), undefined);
  assert.equal(findProductByBarcode([product as any], 'PROD-9001', ['PROD-9001']), undefined);
});

test('does not match partial barcode scans to the wrong product', () => {
  const product = {
    product_id: 'PROD-9001',
    product_name: 'Rila Coco Treat',
    barcode: '0696168522623',
    stock: 20
  };

  assert.equal(findProductByBarcode([product as any], '069616852'), undefined);
});

test('returns all products that share an exact printed barcode', () => {
  const products = [
    { product_id: 'KODO', product_name: 'Kodo Laddu', barcode: '0762765185584' },
    { product_id: 'PEARL', product_name: 'Pearl Millet Laddu', barcode: '0762765185584' },
    { product_id: 'COCONUT', product_name: 'Coconut Balls', barcode: '0615272919269' }
  ];

  assert.deepEqual(findProductsByBarcode(products as any, '0 762765 185584'), products.slice(0, 2));
});

test('catalog contains all 12 label products with printed barcode and zero starting stock', () => {
  assert.equal(rilaLadduProducts.length, 12);
  assert.equal(new Set(rilaLadduProducts.map((product) => product.product_id)).size, 12);
  assert.ok(rilaLadduProducts.every((product) => /^\d{13}$/.test(product.barcode || '') && product.stock === 0));
});

test('shared jelly barcode identifies exactly the three flavor choices', () => {
  assert.equal(rilaJellyProducts.length, 3);
  assert.deepEqual(
    findProductsByBarcode(rilaJellyProducts as any, '0 789889 566103').map((product) => product.product_name),
    ['Jelly Orange', 'Jelly Tamarind', 'Jelly Mango']
  );
});
