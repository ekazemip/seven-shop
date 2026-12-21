'use client';

import { HomeBrand } from '@/types/home';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

export function ProductBrandFilter({ brands }: { brands: HomeBrand[] }) {
  const searchParams = useSearchParams();
  const selectValue = searchParams.get('brand') ?? '';
  const router = useRouter();
  const pathName = usePathname();
  function handleBrandSort(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value !== '') {
      params.set('brand', value);
    } else {
      params.delete('brand');
    }
    params.delete('page');
    const queryString = params.toString();
    const address = queryString ? `${pathName}?${queryString}` : pathName;
    router.push(address);
  }
  return (
    <select value={selectValue} onChange={(event) => handleBrandSort(event.target.value)} id="">
      <option value="">همه گزینه ها </option>
      {brands.map((brand) => (
        <option value={brand.slug} key={brand.slug}>
          {brand.title}
        </option>
      ))}
    </select>
  );
}
