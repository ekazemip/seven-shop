import { getCategoryProducts } from '@/lib/api/products';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const category = url.searchParams.get('category');
  const page = url.searchParams.get('page');
  if (category === null || category === '') {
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
    });
    return Response.json({ data: products });
  } catch{
    return Response.json({error:{message:'دریافت محصولات با مشکل مواجه شد.'}},{status:500})
  }
}
