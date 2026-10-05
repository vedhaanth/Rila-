import { Product } from '../types';

export function normalizeBarcode(value: string): string {
  return value.trim().replace(/[^a-z0-9]/gi, '').toLowerCase();
}

export function findProductsByBarcode(products: Product[], codeToSearch: string): Product[] {
  const query = normalizeBarcode(codeToSearch);
  if (!query) return [];

  return products.filter((product) => {
    const ids = [product.product_id, product.barcode, product.product_name]
      .filter(Boolean)
      .map((value) => normalizeBarcode(String(value)));

    return ids.includes(query);
  });
}

export function findProductByBarcode(products: Product[], codeToSearch: string, excludedProductIds: string[] = []): Product | undefined {
  const excluded = new Set((excludedProductIds || []).map((id) => normalizeBarcode(String(id))));
  return findProductsByBarcode(products, codeToSearch).find(
    (product) => !excluded.has(normalizeBarcode(String(product.product_id)))
  );
}
