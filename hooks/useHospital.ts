// hooks/useHospital.ts
import { useQuery } from '@tanstack/react-query';
import { fetchHospital } from '../services/api';

export const useHospital = (id: string) => {
  return useQuery({
    queryKey: ['hospital', id],
    queryFn: () => fetchHospital(id),
    enabled: !!id,
  });
};
