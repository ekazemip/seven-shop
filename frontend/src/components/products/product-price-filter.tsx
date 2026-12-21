'use client';

import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import Input from '../ui/input';
import { useState, useId } from 'react';
import type { FormEvent } from 'react';
import Button from '../ui/button';

export default function ProductPriceFilter() {
  const [priceError, setPriceError] = useState('');
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (minPrice !== '' && maxPrice !== '') {
      if (Number(minPrice) > Number(maxPrice)) {
        setPriceError('حداقل قیمت نمی‌تواند از حداکثر بیشتر باشد');
        return;
      }
    }
    setPriceError('');
    const params = new URLSearchParams(searchParams.toString());
    if (minPrice !== '') {
      params.set('min_price', minPrice);
    } else {
      params.delete('min_price');
    }
    if (maxPrice !== '') {
      params.set('max_price', maxPrice);
    } else {
      params.delete('max_price');
    }
    params.delete('page');
    const queryString = params.toString();
    const address = queryString ? `${pathName}?${queryString}` : pathName;
    router.push(address);
  }
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();
  const [minPrice, setMinPrice] = useState(searchParams.get('min_price') ?? '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('max_price') ?? '');
  const minPriceId = useId();
  const maxPriceId = useId();
  return (
    <form onSubmit={handleSubmit}>
      <Input
        label={'حداقل قیمت'}
        type="number"
        id={minPriceId}
        min={0}
        value={minPrice}
        onChange={setMinPrice}
      />
      <Input
        label={'قیمت حداکثر'}
        type="number"
        id={maxPriceId}
        min={0}
        value={maxPrice}
        onChange={setMaxPrice}
      />
      {priceError && <p>{priceError}</p>}
      <Button type="submit" variant="secondary">
        اعمال قیمت
      </Button>
    </form>
  );
}
