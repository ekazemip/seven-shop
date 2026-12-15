import type {
  HomeBanner,
  HomeBrand,
  HomeCategory,
  HomeData,
  HomeFAQ,
  HomeFeaturedGroup,
  HomeProduct,
} from '@/types/home';
export function isHomeBanner(value: unknown): value is HomeBanner {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('id' in value) || typeof value.id !== 'number') {
    return false;
  }
  if (!('image' in value) || typeof value.image !== 'string') {
    return false;
  }
  if (!('title' in value) || typeof value.title !== 'string') {
    return false;
  }
  if (!('link' in value) || typeof value.link !== 'string') {
    return false;
  }
  return true;
}

export function isHomeFAQ(value: unknown): value is HomeFAQ {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('id' in value) || typeof value.id !== 'number') {
    return false;
  }
  if (!('question' in value) || typeof value.question !== 'string') {
    return false;
  }
  if (!('answer' in value) || typeof value.answer !== 'string') {
    return false;
  }
  return true;
}

export function isHomeBrand(value: unknown): value is HomeBrand {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('title' in value) || typeof value.title !== 'string') {
    return false;
  }
  if (!('slug' in value) || typeof value.slug !== 'string') {
    return false;
  }
  return true;
}

export function isHomeCategory(value: unknown): value is HomeCategory {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('title' in value) || typeof value.title !== 'string') {
    return false;
  }
  if (!('slug' in value) || typeof value.slug !== 'string') {
    return false;
  }
  if (
    !('parent_slug' in value) ||
    (typeof value.parent_slug !== 'string' && value.parent_slug !== null)
  ) {
    return false;
  }
  return true;
}

export function isHomeProduct(value: unknown): value is HomeProduct {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('name' in value) || typeof value.name !== 'string') {
    return false;
  }
  if (!('slug' in value) || typeof value.slug !== 'string') {
    return false;
  }
  if (
    !('main_image' in value) ||
    (typeof value.main_image !== 'string' && value.main_image !== null)
  ) {
    return false;
  }
  if (
    !('display_price' in value) ||
    (typeof value.display_price !== 'string' && value.display_price !== null)
  ) {
    return false;
  }
  if (!('is_in_stock' in value) || typeof value.is_in_stock !== 'boolean') {
    return false;
  }
  if (!('brand' in value) || !isHomeBrand(value.brand)) {
    return false;
  }
  return true;
}

export function isHomeFeaturedGroup(value: unknown): value is HomeFeaturedGroup {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('brand' in value) || !isHomeBrand(value.brand)) {
    return false;
  }
  if (!('products' in value) || !Array.isArray(value.products)) {
    return false;
  }
  if (!value.products.every(isHomeProduct)) {
    return false;
  }
  return true;
}

export function isHomeData(value: unknown): value is HomeData {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (
    !('banners' in value) ||
    !Array.isArray(value.banners) ||
    !value.banners.every(isHomeBanner)
  ) {
    return false;
  }
  if (!('faqs' in value) || !Array.isArray(value.faqs) || !value.faqs.every(isHomeFAQ)) {
    return false;
  }
  if (
    !('categories' in value) ||
    !Array.isArray(value.categories) ||
    !value.categories.every(isHomeCategory)
  ) {
    return false;
  }
  if (
    !('discounted_products' in value) ||
    !Array.isArray(value.discounted_products) ||
    !value.discounted_products.every(isHomeProduct)
  ) {
    return false;
  }
  if (
    !('featured_by_brand' in value) ||
    !Array.isArray(value.featured_by_brand) ||
    !value.featured_by_brand.every(isHomeFeaturedGroup)
  ) {
    return false;
  }

  return true;
}
