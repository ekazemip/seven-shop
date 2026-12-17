import { apiRequest } from './server';
import { isProductPage } from './product-guards';
export async function getCategoryProducts({ slug, page = 1 }: { slug: string; page?: number }) {
  const query = new URLSearchParams({ category: slug ,page:String(page) });
  const response = await apiRequest({ path: `/api/catalog/products/?${query}` });
  if (!isProductPage(response.data)) {
    throw new Error('ساختار اطلاعات محصولات معتبر نیست!');
  }
  return response.data;
}
