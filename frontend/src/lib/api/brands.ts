import { apiRequest } from './server';
import { isBrandPage } from './brand-guards';

export async function getBrands() {
  const response = await apiRequest({ path: '/api/catalog/brands/' });
  if (!isBrandPage(response.data)) {
    throw new Error('ساختار اطلاعات برندها معتبر نیست');
  }
  return response.data.results;
}
