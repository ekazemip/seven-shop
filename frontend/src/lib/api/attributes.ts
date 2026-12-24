import { isAttributeFilter } from './attribute-guards';
import { isPaginatedResponse } from './pagination-guards';
import { apiRequest } from './server';
import { AttributeFilter } from './types';

export async function getAttributePage({
  category,
  page = 1,
}: {
  category: string;
  page?: number;
}) {
  const query = new URLSearchParams({ category: category, page: String(page) });
  const response = await apiRequest({ path: `/api/catalog/attributes/?${query}` });
  if (!isPaginatedResponse(response.data, isAttributeFilter)) {
    throw new Error('ساختار اطلاعات ویژگی‌ها معتبر نیست.');
  }
  return response.data;
}

export async function getAttributes({ category }: { category: string }) {
  const allAttributes: AttributeFilter[] = [];
  let pageNumber = 1;
  while (true) {
    const attributePage = await getAttributePage({ category: category, page: pageNumber });
    allAttributes.push(...attributePage.results);
    if (attributePage.next === null) {
      break;
    }
    pageNumber++;
  }
  return allAttributes;
}
