// hooks/useHospitals.ts
import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query';
import { fetchHospitals } from '../services/api';

export const useHospitals = (filters: any) => {
  return useInfiniteQuery({
    queryKey: ['hospitals', filters],
    queryFn: ({ pageParam = 1 }) => fetchHospitals(pageParam, filters),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any, allPages: any[]) => {
      const next = lastPage?.['hydra:view']?.['hydra:next'] as
        | string
        | undefined;
      if (next) {
        const qs = next.split('?')[1] ?? '';
        const pageStr = new URLSearchParams(qs).get('page');
        if (pageStr) return Number(pageStr);
      }
      const totalItems = Number(lastPage?.['hydra:totalItems'] ?? 0);
      const PER_PAGE = 10;
      const totalPages = Math.ceil(totalItems / PER_PAGE);
      const nextPage = allPages.length + 1;
      return nextPage <= totalPages ? nextPage : undefined;
    },
    placeholderData: keepPreviousData,
  });
};
