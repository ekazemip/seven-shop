import type { PaginatedResponse } from './types';
export function isPaginatedResponse<T>(
  value: unknown,
  isItem: (item: unknown) => item is T
): value is PaginatedResponse<T> {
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
  if (!('results' in value) || !Array.isArray(value.results) || !value.results.every(isItem)) {
    return false;
  }
  return true;
}
