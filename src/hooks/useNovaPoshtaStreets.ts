import { useQuery } from '@tanstack/react-query';
import { getStreets } from '@/api/novaPoshta';

export const useNovaPoshtaStreets = (cityRef: string, searchQuery: string) => {
  const query = searchQuery.trim();

  return useQuery({
    queryKey: ['nova-poshta', 'streets', cityRef, query],
    queryFn: () => getStreets(cityRef, query),
    enabled: !!cityRef && query.length >= 1,
    staleTime: 1000 * 60 * 60,
  });
};
