import { getCategoryProducts } from '@/lib/api/products';
import ProductList from '@/components/products/product-list';

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const productPage = await getCategoryProducts({ slug });

  return (
    <main>
      <h1>{slug}</h1>
      <ProductList initialPage={productPage} slug={slug} key={slug}></ProductList>
    </main>
  );
}
