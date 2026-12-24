import { isHomeBrand } from './home-guards';
import { isPaginatedResponse } from './pagination-guards';
import { apiRequest } from './server';

export async function getBrands() {
  const response = await apiRequest({ path: '/api/catalog/brands/' });
  if (!isPaginatedResponse(response.data, isHomeBrand)) {
    throw new Error('ساختار اطلاعات برندها معتبر نیست');
  }
  return response.data.results;
}
