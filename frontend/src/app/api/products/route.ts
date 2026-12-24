import { getCategoryProducts } from '@/lib/api/products';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const category = url.searchParams.get('category') ?? undefined;
  const page = url.searchParams.get('page');
  const brand = url.searchParams.get('brand') ?? undefined;
  const ordering = url.searchParams.get('ordering') ?? undefined;
  const search = url.searchParams.get('search') ?? undefined;
  const in_stock = url.searchParams.get('in_stock') ?? undefined;
  const min_price = url.searchParams.get('min_price') ?? undefined;
  const max_price = url.searchParams.get('max_price') ?? undefined;
  const attribute_id = url.searchParams.get('attribute_id') ?? undefined;
  const attribute_value = url.searchParams.get('attribute_value') ?? undefined;
  if (category === '') {
    return Response.json({ error: { message: 'دسته‌بندی معتبر نیست' } }, { status: 400 });
  }

  const pageNumber = page === null ? 1 : Number(page);
  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    return Response.json({ error: { message: 'شماره صفحه معتبر نیست' } }, { status: 400 });
  }
  try {
    const products = await getCategoryProducts({
      slug: category,
      page: pageNumber,
      filters: {
        brand: brand,
        ordering: ordering,
        in_stock: in_stock,
        min_price: min_price,
        max_price: max_price,
        attribute_id: attribute_id,
        attribute_value: attribute_value,
        search: search,
      },
    });
    return Response.json({ data: products });
  } catch {
    return Response.json(
      { error: { message: 'دریافت محصولات با مشکل مواجه شد.' } },
      { status: 500 }
    );
  }
}
