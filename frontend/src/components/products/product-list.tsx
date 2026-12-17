'use client';
import type { ProductPage } from '@/lib/api/types';
import ProductCard from './product-card';
import { useState, useRef, useEffect, useCallback } from 'react';
import { isProductPage } from '@/lib/api/product-guards';
import Button from '../ui/button';
import Loader from '../loader';
export type ProductListProps = {
  initialPage: ProductPage;
  slug: string;
};

export default function ProductList({ initialPage, slug }: ProductListProps) {
  const [products, setProducts] = useState(initialPage.results);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(initialPage.next !== null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const isRequestingRef = useRef(false);
  const loadNextPage = useCallback(async () => {
    const nextPage = currentPage + 1;
    const query = new URLSearchParams({ category: slug, page: String(nextPage) });
    if (isRequestingRef.current) {
      return;
    }
    isRequestingRef.current = true;
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/products?${query}`);
      if (!response.ok) {
        throw new Error('دریافت اطلاعات ناموفق بود');
      }
      const body: unknown = await response.json();
      if (
        !(typeof body === 'object') ||
        body === null ||
        !('data' in body) ||
        !isProductPage(body.data)
      ) {
        throw new Error('ساختار اطلاعات محصولات معتبر نیست!');
      }
      const data = body.data;
      setProducts((currentProducts) => [...currentProducts, ...data.results]);
      setCurrentPage(nextPage);
      setHasNextPage(data.next !== null);
    } catch {
      setError('دریافت محصولات ناموفق بود.دوباره تلاش کنید .');
    } finally {
      setIsLoading(false);
      isRequestingRef.current = false;
    }
  }, [currentPage,slug]);
  useEffect(() => {
    const currentRef = loadMoreRef.current;
    if (currentRef === null) {
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (
        entries[0].isIntersecting === true &&
        hasNextPage === true &&
        isLoading === false &&
        error === null
      ) {
        loadNextPage();
      }
    });
    observer.observe(currentRef);
    return () => {
      observer.disconnect();
    };
  }, [isLoading,hasNextPage,error,loadNextPage]);
  return (
    <div>
      {products.length === 0 ? (
        <p>محصولی در این دسته وجود ندارد</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 p-5">
          {products.map((product) => {
            const price = product.display_price === null ? null : Number(product.display_price);
            const safePrice =
              price === null || !Number.isFinite(price) || price <= 0 ? null : price;

            return (
              <ProductCard
                key={product.slug}
                title={product.name}
                imageSrc={product.main_image ?? undefined}
                inStock={product.is_in_stock}
                price={safePrice}
              ></ProductCard>
            );
          })}
        </div>
      )}
      {error && <p role="alert">{error}</p>}
      {hasNextPage && (
        <Button onClick={loadNextPage} disabled={isLoading}>
          {isLoading ? 'درحال دریافت ...' : 'نمایش محصولات بیشتر'}
        </Button>
      )}
      <div className="h-1" ref={loadMoreRef}></div>
      {isLoading&&(<Loader/>)}
    </div>
    
  );
}
