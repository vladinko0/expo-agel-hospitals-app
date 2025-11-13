// services/api.ts
import {
  AmbulanceListResponse,
  Hospital,
  HospitalListResponse,
} from '../types/api';

const API_BASE_URL = 'https://moj.agel.sk/api/v1/public';

export const fetchHospitals = async (
  page: number,
  filters?: any,
): Promise<HospitalListResponse> => {
  const queryParams = new URLSearchParams();

  // povinné parametre
  queryParams.set('page', page.toString());
  queryParams.set('itemsPerPage', '10');

  // FULLTEXT – podľa vzorového volania sa používa parameter "fulltext"
  if (filters?.fulltext && filters.fulltext.trim() !== '') {
    queryParams.append('fulltext', filters.fulltext.trim());
  }

  // MESTO – podľa vzoru "address.city[]"
  if (filters?.city && filters.city.trim() !== '') {
    queryParams.append('address.city[]', filters.city.trim());
  }

  // ŠPECIALIZÁCIA
  // API očakáva ID kategórie v "ambulances.procedures.categories[]".
  // Ak je v inpute číslo (napr. "13"), pošleme ho ako categories[].
  // Ak je tam text (napr. "Ortopédia"), použijeme ho aspoň ako ďalší fulltext filter,
  // aby nespôsoboval chybu, aj keď to nie je plnohodnotný filter kategórie.
  if (filters?.specialization && filters.specialization.trim() !== '') {
    const spec = filters.specialization.trim();
    const asNumber = Number(spec);

    if (!Number.isNaN(asNumber)) {
      queryParams.append('ambulances.procedures.categories[]', spec);
    } else {
      queryParams.append('fulltext', spec);
    }
  }

  // OŠETRUJE DETI – podľa hydra:template a vzoru "ambulances.treatsChildren=1"
  if (filters?.treatsChildren) {
    queryParams.append('ambulances.treatsChildren', '1');
  }

  // zoradenie + preferencia tých s voľnými termínmi (ako vo vzore)
  queryParams.append('order[name]', 'asc');
  queryParams.append('withAppointmentsFirst', '1');

  const url = `${API_BASE_URL}/hospitals?${queryParams.toString()}`;

  const response = await fetch(url);
  if (!response.ok) {
    console.warn(
      'fetchHospitals error',
      response.status,
      response.statusText,
      url,
    );
    throw new Error('Network response was not ok');
  }

  return response.json();
};

export const fetchHospital = async (id: string): Promise<Hospital> => {
  const response = await fetch(`${API_BASE_URL}/hospitals/${id}`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const fetchAmbulances = async (
  hospitalId: string,
  page: number,
): Promise<AmbulanceListResponse> => {
  const queryParams = new URLSearchParams({
    hospital: hospitalId,
    page: page.toString(),
    itemsPerPage: '10',
  });

  const response = await fetch(`${API_BASE_URL}/ambulances?${queryParams}`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

// DOPLNENÉ: pre useSpecializationHospitalIds – volanie podľa názvu ambulancie
export const fetchAmbulancesBySpecialization = async (
  specialization: string,
): Promise<AmbulanceListResponse> => {
  const queryParams = new URLSearchParams({
    name: specialization,
    itemsPerPage: '100',
  });

  const url = `${API_BASE_URL}/ambulances?${queryParams.toString()}`;

  const response = await fetch(url);
  if (!response.ok) {
    console.warn(
      'fetchAmbulancesBySpecialization error',
      response.status,
      response.statusText,
      url,
    );
    throw new Error('Network response was not ok');
  }

  return response.json();
};
