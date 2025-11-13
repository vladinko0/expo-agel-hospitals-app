// hooks/useSpecializationHospitalIds.ts
import {useQuery} from '@tanstack/react-query';
import {fetchAmbulancesBySpecialization} from '../services/api';

// vráti pole ID nemocníc, ktoré majú ambulanciu s daným názvom (špecializáciou)
export const useSpecializationHospitalIds = (specialization?: string) => {
  const trimmed = specialization?.trim();

  return useQuery({
    queryKey: ['specialization-hospital-ids', trimmed],
    enabled: !!trimmed && trimmed.length > 0,
    queryFn: () => fetchAmbulancesBySpecialization(trimmed!),
    select: data => {
      const ids = new Set<number>();

      const members = (data as any)?.['hydra:member'] ?? [];
      for (const amb of members) {
        const hospitalIri = amb.hospital?.['@id'] as string | undefined;
        if (!hospitalIri) continue;

        const parts = hospitalIri.split('/');
        const idStr = parts[parts.length - 1];
        const idNum = Number(idStr);
        if (!Number.isNaN(idNum)) {
          ids.add(idNum);
        }
      }

      return Array.from(ids);
    },
  });
};
