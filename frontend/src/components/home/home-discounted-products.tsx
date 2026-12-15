import { HomeProduct } from '@/types/home';
import ProductCard from '../products/product-card';

export default function HomeDiscountedProducts({ products }: { products: HomeProduct[] }) {
  const cards = products
    .map((product) => {
      const price = product.display_price === null ? null : Number(product.display_price);
      if (price === null || !Number.isFinite(price) || price <= 0) return null;

      return (
        <div key={product.slug}>
          <ProductCard
            title={product.name}
            imageSrc={product.main_image ?? undefined}
            price={price}
            inStock={product.is_in_stock}
          />
        </div>
      );
    })
    .filter((card) => card !== null);
  return (
    <section id="special-offers">
      <h2>محصولات تخفیف دار </h2>
      {cards.length === 0 ? (
        <p>فعلاً محصول تخفیف‌داری برای نمایش نیست</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards}</div>
      )}
    </section>
  );
}
