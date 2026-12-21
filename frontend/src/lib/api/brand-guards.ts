import { isHomeBrand } from './home-guards';
import { BrandPage } from './types';

export function isBrandPage(value: unknown): value is BrandPage {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('count' in value) || typeof value.count !== 'number') {
    return false;
  }
  if (!('next' in value) || (typeof value.next !== 'string' && value.next !== null)) {
    return false;
  }
  if (!('previous' in value) || (typeof value.previous !== 'string' && value.previous !== null)) {
    return false;
  }
  if (!('results' in value) || !Array.isArray(value.results) || !value.results.every(isHomeBrand)) {
    return false;
  }
  return true;
}
