import { HomeBrand, HomeProduct } from '@/types/home';

export type ApiSuccess<T> = {
  data: T;
  message: string | null;
};

export type ApiErrorResponse = {
  error: {
    message: string;
    code: string;
    data: unknown;
  };
};
export type TokenPair = {
  access: string;
  refresh: string;
};

export type RefreshData = {
  access: string;
};

export type ProductPage = {
  count: number;
  next: string | null;
  previous: string | null;
  results: HomeProduct[];
};
export type AttributeFilter = {
  id: number;
  title: string;
  values: string[];
};
export type AttributePage = {
  count: number;
  next: string | null;
  previous: string | null;
  results: AttributeFilter[];
};
export type BrandPage = {
  count: number;
  next: string | null;
  previous: string | null;
  results: HomeBrand[];
};
export type ProductFilters = {
  brand?: string;
  ordering?: string;
  in_stock?: string;
  min_price?: string;
  max_price?: string;
  attribute_id?: string;
  attribute_value?: string;
};
