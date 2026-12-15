import { HomeFeaturedGroup } from '@/types/home';
import ProductCard from '../products/product-card';

export default function HomeFeaturedProducts({ groups }: { groups: HomeFeaturedGroup[] }) {
  return (
    <div>
      {groups.map((group) => {
        const cards = group.products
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
        if (cards.length === 0) return null;
        return (
          <div key={group.brand.slug}>
            <h2>{group.brand.title}</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{cards}</div>
          </div>
        );
      })}
    </div>
  );
}
