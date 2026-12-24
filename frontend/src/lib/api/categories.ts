import type { HomeCategory } from '@/types/home';
import { isHomeCategory } from './home-guards';
import { isPaginatedResponse } from './pagination-guards';
import { apiRequest } from './server';

export default async function getCategoryPage({ page = 1 }: { page?: number }) {
  const query = new URLSearchParams({ page: String(page) });
  const response = await apiRequest({ path: `/api/catalog/categories/?${query}` });
  if (!isPaginatedResponse(response.data, isHomeCategory)) {
    throw new Error('ساختار دسته بندی ها نامعتبر است .');
  }
  return response.data;
}

export async function getCategories() {
  const allCategories: HomeCategory[] = [];
  let pageNumber = 1;
  while (true) {
    const categoryPage = await getCategoryPage({ page: pageNumber });
    allCategories.push(...categoryPage.results);
    if (categoryPage.next === null) break;
    pageNumber++;
  }
  return allCategories;
}
