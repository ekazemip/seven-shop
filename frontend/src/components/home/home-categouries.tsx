import { HomeCategory } from '@/types/home';
import LinkButton from '../ui/link-button';
import { categoryIcons } from '../icons/categoury-icon';
import SvgProductsIcon from '../icons/products-icon';

export default function HomeCategouries({ categories }: { categories: HomeCategory[] }) {
  return (
    <div>
      <h2>دسته بندی محصولات </h2>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 ">
        {categories.length > 0 ? (
          categories.map((category) => {
            const Icon = categoryIcons[category.slug] ?? SvgProductsIcon;

            return (
              <LinkButton
                variant="secondary"
                href={`/products/${category.slug}`}
                key={category.slug}
                className="group flex flex-col h-[130px] bg-surface px-3 py-5 text-center transition hover:border-line-strong hover:bg-surface-raised"
              >
                <div className="flex items-center justify-center bg-surface w-[56px] h-[56px] rounded-2xl">
                  <Icon />
                </div>
                {category.title}
              </LinkButton>
            );
          })
        ) : (
          <p className="col-span-full">دسته‌بندی‌ای برای نمایش وجود ندارد</p>
        )}
      </div>
    </div>
  );
}
