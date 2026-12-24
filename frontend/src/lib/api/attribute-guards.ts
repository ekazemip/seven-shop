import { AttributeFilter } from './types';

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
