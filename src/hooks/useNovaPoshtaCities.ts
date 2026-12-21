import { useQuery } from '@tanstack/react-query';
import { getCities } from '@/api/novaPoshta';

export const useNovaPoshtaCities = (searchQuery: string) => {
  const query = searchQuery.trim();

  return useQuery({
    queryKey: ['nova-poshta', 'cities', query],
    queryFn: () => getCities(query),
    enabled: query.length >= 1,
    staleTime: 1000 * 60 * 60,
  });
};
