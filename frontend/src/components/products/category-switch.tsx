'use client';

import type { HomeCategory } from '@/types/home';
import { useSearchParams, useRouter } from 'next/navigation';

export default function CategorySwitch({
  categories,
  currentSlug,
}: {
  categories: HomeCategory[];
  currentSlug: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  function handleCategoryChange(newSlug: string) {
    const query = new URLSearchParams(searchParams.toString());
    query.delete('attribute_id');
    query.delete('attribute_value');
    query.delete('page');
    const queryString = query.toString();
    const path = `/products/${newSlug}`;
    const address = queryString ? `${path}?${queryString}` : path;
    router.push(address);
  }
  return (
    <>
      <label htmlFor="category-switch">دسته بندی</label>
      <select
        id="category-switch"
        value={currentSlug}
        onChange={(event) => handleCategoryChange(event.target.value)}
      >
        {categories.map((category) => {
          return (
            <option key={category.slug} value={category.slug}>
              {category.title}
            </option>
          );
        })}
      </select>
    </>
  );
}
