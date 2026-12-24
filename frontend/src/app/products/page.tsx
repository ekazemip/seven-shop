import BreadCrumb from '@/components/layout/breadcrumb';
import { getCategoryProducts } from '@/lib/api/products';
import ProductList from '@/components/products/product-list';
export default async function Products({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const searchTerm = params.q?.trim() ?? '';
  const productPage = await getCategoryProducts({ filters: { search: searchTerm } });
  return (
    <main className="w-full max-w-6xl mx-auto p-4 flex-1 flex flex-col gap-4">
      <BreadCrumb currentLabel="محصولات"></BreadCrumb>
      <p>محصول پیدا شد:{productPage.count}</p>
      {searchTerm ? <h1>نتایج جست‌وجو برای:{searchTerm} </h1> : <h1>محصولات</h1>}
      <ProductList
        initialPage={productPage}
        filters={{ search: searchTerm }}
        key={searchTerm}
      ></ProductList>
    </main>
  );
}
