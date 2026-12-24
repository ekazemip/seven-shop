import { getCategoryProducts } from '@/lib/api/products';
import ProductList from '@/components/products/product-list';
import ProductSort from '@/components/products/product-sort';
import { getBrands } from '@/lib/api/brands';
import { ProductBrandFilter } from '@/components/products/product-brand-filter';
import { ProductStockFilter } from '@/components/products/product-stock-filter';
import { ProductFilters } from '@/lib/api/types';
import ProductPriceFilter from '@/components/products/product-price-filter';
import { getAttributes } from '@/lib/api/attributes';
import ProductAttributeFilter from '@/components/products/product-attribute-filter';
import ProductFiltersMobile from '@/components/products/product-filters-mobile';
import { getCategories } from '@/lib/api/categories';
import CategorySwitch from '@/components/products/category-switch';

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<ProductFilters>;
}) {
  const { slug } = await params;
  const attributes = await getAttributes({ category: slug });
  const filters = await searchParams;
  const productPage = await getCategoryProducts({ slug, filters });
  const brands = await getBrands();
  const categories = await getCategories();
  const listKey = JSON.stringify([
    slug,
    filters.brand,
    filters.search,
    filters.ordering,
    filters.in_stock,
    filters.min_price,
    filters.max_price,
    filters.attribute_id,
    filters.attribute_value,
  ]);
  const priceKey = JSON.stringify([filters.min_price, filters.max_price]);
  return (
    <main>
      <h1>{slug}</h1>
      <div className="md:hidden">
        <CategorySwitch categories={categories} currentSlug={slug}></CategorySwitch>
      </div>
      <ProductSort></ProductSort>
      <ProductFiltersMobile>
        <ProductBrandFilter brands={brands}></ProductBrandFilter>
        <ProductAttributeFilter attributes={attributes}></ProductAttributeFilter>
        <ProductStockFilter></ProductStockFilter>

        <ProductPriceFilter key={priceKey}></ProductPriceFilter>
      </ProductFiltersMobile>
      <div className="hidden md:block">
        <ProductBrandFilter brands={brands}></ProductBrandFilter>
        <ProductAttributeFilter attributes={attributes}></ProductAttributeFilter>
        <ProductStockFilter></ProductStockFilter>
        <ProductPriceFilter key={priceKey}></ProductPriceFilter>
      </div>
      <ProductList
        initialPage={productPage}
        slug={slug}
        filters={filters}
        key={listKey}
      ></ProductList>
    </main>
  );
}
