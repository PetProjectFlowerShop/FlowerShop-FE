import { useQuery } from '@tanstack/react-query';
import { getCatalogProducts } from '@/api/flowers';
import { useDebounce } from '@/hooks/useDebounce';

import { normalizeSearchQuery, isValidSearchQuery } from '@/utils/normalizeSearchQuery';

const MIN_SEARCH_LENGTH = 3;
const DEBOUNCE_DELAY = 300;
const SUGGESTIONS_LIMIT = 5;

export function useProductSearch(searchValue: string) {
  const normalizedValue = normalizeSearchQuery(searchValue);
  const isValidSearch = isValidSearchQuery(normalizedValue);

  const keyword = useDebounce(normalizedValue, DEBOUNCE_DELAY);

  const isSearchReady =
    isValidSearch && keyword.length >= MIN_SEARCH_LENGTH && keyword === normalizedValue;

  const query = useQuery({
    queryKey: ['catalog-search', keyword],
    queryFn: ({ signal }) =>
      getCatalogProducts({
        keyword,
        size: SUGGESTIONS_LIMIT,
        signal,
      }),
    enabled: isSearchReady,
  });

  return {
    products: query.data ?? [],
    isLoading: query.isFetching,
    isError: query.isError,
    isSuccess: query.isSuccess,
    isValidSearch,
    isSearchReady,
  };
}
