export type HomeBanner = {
  id: number;
  title: string;
  image: string;
  link: string;
};

export type HomeFAQ = {
  id: number;
  question: string;
  answer: string;
};

export type HomeBrand = {
  title: string;
  slug: string;
};

export type HomeProduct = {
  name: string;
  slug: string;
  brand: HomeBrand;
  main_image: string | null;
  display_price: string | null;
  is_in_stock: boolean;
};

export type HomeCategory = {
  title: string;
  slug: string;
  parent_slug: string | null;
};

export type HomeFeaturedGroup = {
  brand:HomeBrand;
  products:HomeProduct[];
};

export type HomeData = {
  banners : HomeBanner[];
  faqs:HomeFAQ[];
  categories : HomeCategory[];
  discounted_products:HomeProduct[];
  featured_by_brand : HomeFeaturedGroup[];
}
