// hooks/useAmbulances.ts
import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchAmbulances } from '../services/api';

export const useAmbulances = (hospitalId: string) => {
  return useInfiniteQuery({
    queryKey: ['ambulances', hospitalId],
    queryFn: ({ pageParam = 1 }) => fetchAmbulances(hospitalId, pageParam),
    getNextPageParam: (lastPage: any) => {
      const next = lastPage?.['hydra:view']?.['hydra:next'] as string | undefined;
      if (!next) return undefined;

      // next je relatívna URL typu "/api/v1/public/ambulances?...&page=2"
      const qs = next.includes('?') ? next.split('?')[1] : '';
      const pageStr = new URLSearchParams(qs).get('page');
      return pageStr ? Number(pageStr) : undefined;
    },
    enabled: !!hospitalId,
    initialPageParam: 1,
  });
};
