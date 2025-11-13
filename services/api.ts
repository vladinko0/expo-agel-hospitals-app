// services/api.ts
import { AmbulanceListResponse, Hospital, HospitalListResponse } from '../types/api';

const API_BASE_URL = 'https://moj.agel.sk/api/v1/public';

export const fetchHospitals = async (
  page: number,
  filters?: any,
): Promise<HospitalListResponse> => {
  const queryParams = new URLSearchParams({
    page: page.toString(),
    itemsPerPage: '10',
    ...filters,
  });

  const response = await fetch(`${API_BASE_URL}/hospitals?${queryParams}`);
  if (!response.ok) {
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
