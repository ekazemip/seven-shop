'use client';
import { useSearchParams, usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';

export default function ProductSort() {
  const searchParams = useSearchParams();
  const ordering = searchParams.get('ordering') ?? '';
  const router = useRouter();
  const pathName = usePathname();
  function handleSortChange(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value !== '') {
      params.set('ordering', value);
    } else {
      params.delete('ordering');
    }
    params.delete('page');
    const queryString = params.toString();
    const address = queryString ? `${pathName}?${queryString}` : pathName;
    router.push(address);
  }
  return (
    <>
      <label htmlFor="product-sort">مرتب‌سازی بر اساس</label>
      <select
        id="product-sort"
        value={ordering}
        onChange={(event) => handleSortChange(event.target.value)}
      >
        <option value="">ترتیب پیش‌فرض</option>
        <option value="newest">جدیدترین</option>
        <option value="cheapest">ارزان‌ترین</option>
        <option value="expensive">گران‌ترین</option>
      </select>
    </>
  );
}
