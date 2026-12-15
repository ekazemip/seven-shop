import Hero from '@/components/home/hero';
import { getHomeData } from '@/lib/api/home';
import HomeBanners from '@/components/home/home-banners';
import HomeCategouries from '@/components/home/home-categouries';
import HomeDiscountedProducts from '@/components/home/home-discounted-products';
import HomeFeaturedProducts from '@/components/home/home-featured-products';

export default async function Home() {
  const homeData = await getHomeData();
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-bg font-sans ">
      <main className="w-full max-w-[1200px] mx-auto px-4 py-8 lg:py-16">
        <Hero></Hero>
        <br />
        <br />
        <br />
        <br />
        <hr className="text-[#2b3a33]" />
        <br />
        <br />
        <HomeBanners banners={homeData.banners}></HomeBanners>
        <br />
        <hr className="text-[#2b3a33]" />
        <br />
        <HomeCategouries categories={homeData.categories}></HomeCategouries>
        <br />
        <hr className="text-[#2b3a33]" />
        <br />
        <HomeDiscountedProducts products={homeData.discounted_products}></HomeDiscountedProducts>
        <br />
        <br />
        <HomeFeaturedProducts groups={homeData.featured_by_brand}></HomeFeaturedProducts>
      </main>
    </div>
  );
}
