import { HomeBrand, HomeCategory, HomeProduct } from '@/types/home';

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

export type AttributeFilter = {
  id: number;
  title: string;
  values: string[];
};
export type AttributePage = PaginatedResponse<AttributeFilter>;
export type BrandPage = PaginatedResponse<HomeBrand>;
export type CategoryPage = PaginatedResponse<HomeCategory>;
export type ProductPage = PaginatedResponse<HomeProduct>;
export type ProductFilters = {
  brand?: string;
  ordering?: string;
  search?: string;
  in_stock?: string;
  min_price?: string;
  max_price?: string;
  attribute_id?: string;
  attribute_value?: string;
};
export type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};
