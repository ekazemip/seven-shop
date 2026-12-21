'use client';

import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import { useId } from 'react';

export function ProductStockFilter() {
  const searchParams = useSearchParams();
  const stockValue = searchParams.get('in_stock') === 'true';
  const stockId = useId();
  const router = useRouter();
  const pathName = usePathname();
  function handlerStockSort(value: boolean) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set('in_stock', 'true');
    } else {
      params.delete('in_stock');
    }
    params.delete('page');
    const queryString = params.toString();
    const address = queryString ? `${pathName}?${queryString}` : pathName;
    router.push(address);
  }
  return (
    <>
      <label htmlFor={stockId}>فقط کالاهای موجود</label>
      <input
        id={stockId}
        type="checkbox"
        checked={stockValue}
        onChange={(event) => handlerStockSort(event.currentTarget.checked)}
      />
    </>
  );
}
