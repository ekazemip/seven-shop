import { AttributeFilter, AttributePage } from './types';

export function isAttributeFilter(value: unknown): value is AttributeFilter {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('id' in value) || typeof value.id !== 'number') {
    return false;
  }
  if (!('title' in value) || typeof value.title !== 'string') {
    return false;
  }
  if (
    !('values' in value) ||
    !Array.isArray(value.values) ||
    !value.values.every((item) => {
      return typeof item === 'string';
    })
  ) {
    return false;
  }
  return true;
}
export function isAttributePage(value: unknown): value is AttributePage {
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
  if (
    !('results' in value) ||
    !Array.isArray(value.results) ||
    !value.results.every(isAttributeFilter)
  ) {
    return false;
  }
  return true;
}
