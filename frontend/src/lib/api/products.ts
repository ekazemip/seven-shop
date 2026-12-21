import { apiRequest } from './server';
import { isProductPage } from './product-guards';
import type { ProductFilters } from './types';

export async function getCategoryProducts({
  slug,
  page = 1,
  filters,
}: {
  slug: string;
  page?: number;
  filters?: ProductFilters;
}) {
  const query = new URLSearchParams({ category: slug, page: String(page) });
  if (filters?.brand) {
    query.set('brand', filters.brand);
  }
  if (filters?.ordering) {
    query.set('ordering', filters.ordering);
  }
  if (filters?.in_stock === 'true') {
    query.set('in_stock', filters.in_stock);
  }
  if (filters?.min_price) {
    query.set('min_price', filters.min_price);
  }
  if (filters?.max_price) {
    query.set('max_price', filters.max_price);
  }
  if (filters?.attribute_id && filters?.attribute_value) {
    query.set('attribute_id', filters.attribute_id);
    query.set('attribute_value', filters.attribute_value);
  }
  const response = await apiRequest({ path: `/api/catalog/products/?${query}` });
  if (!isProductPage(response.data)) {
    throw new Error('ساختار اطلاعات محصولات معتبر نیست!');
  }
  return response.data;
}
