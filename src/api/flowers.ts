import type { ProductCardType, ProductDetails, ProductFilters } from '@/types/product';
import { apiClient } from './axios';
import type { NormalizedFilters } from '@/utils/normalizeFilters';
import type { SortOption } from '@/constants/sort';
import { toSearchParams } from '@/utils/searchParams';

type CatalogProducts = {
  content: ProductCardType[];
  page: { size: number; number: number; totalElements: number; totalPages: number };
};

type CatalogFetchParams = {
  filters: NormalizedFilters;
  sort: SortOption;
  page: number;
  keyword?: string;
  size?: number;
  signal?: AbortSignal;
};

type SearchFetchParams = {
  keyword: string;
  size: number;
  signal?: AbortSignal;
};

type FetchProductsParams = CatalogFetchParams | SearchFetchParams;

export async function getRecommendationsProducts() {
  const response = await apiClient.get<ProductCardType[]>('/flowers/recommendations');

  return response.data;
}

export async function getCatalogProducts() {
  const { data } = await apiClient.get<CatalogProducts>('/flowers/search?page=0&size=12&');

  return data.content;
}

export async function getProductById({ id }: { id: number }) {
  const { data } = await apiClient.get<ProductDetails>(`/flowers/${id}`);
  return data;
}

export async function getProductByIds({ ids }: { ids: number[] }) {
  const params = new URLSearchParams();
  ids.forEach((id) => {
    params.append('ids', String(id));
  });

  const { data } = await apiClient.get<ProductCardType[]>('/flowers/batch', {
    params,
  });

  return data;
}

export async function getProductFilters() {
  const { data } = await apiClient.get<ProductFilters>('/flowers/filters');
  return data;
}

export async function fetchProducts(params: FetchProductsParams) {
  const searchParams = 'filters' in params ? toSearchParams(params.filters) : new URLSearchParams();

  if (params.keyword?.trim()) {
    searchParams.set('keyword', params.keyword.trim());
  }

  if ('filters' in params) {
    if (params.sort !== 'top') {
      const sortParams: Record<
        Exclude<SortOption, 'top'>,
        { sortBy: string; sortOrder: string }
      > = {
        'price-desc': { sortBy: 'price', sortOrder: 'desc' },
        'price-asc': { sortBy: 'price', sortOrder: 'asc' },
      };

      const { sortBy, sortOrder } = sortParams[params.sort];

      searchParams.set('sortBy', sortBy);
      searchParams.set('sortOrder', sortOrder);
    }

    searchParams.set('page', String(params.page - 1));
  } else {
    searchParams.set('page', '0');
  }

  searchParams.set('size', String(params.size ?? 12));

  const { data } = await apiClient.get<CatalogProducts>('/flowers/search', {
    params: searchParams,
    signal: params.signal,
  });

  return data;
}
