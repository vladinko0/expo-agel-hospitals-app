export interface HospitalAddress {
  id: number;
  street: string;
  city: string;
  zip: string;
  country: string;
  coordinates: string;
}

export interface File {
  id: string;
  name: string;
  url: string;
}

export interface Hospital {
  id: number;
  name: string;
  address: HospitalAddress;
  status: string;
  thumbnail?: File;
  nextAvailableSlot: string | null;
}

export interface HospitalListResponse {
  'hydra:member': Hospital[];
  'hydra:totalItems': number;
  'hydra:view': {
    '@id': string;
    '@type': string;
  };
}

export interface Ambulance {
  id: number;
  name: string;
  hospital: {
    id: number;
    name: string;
    address: HospitalAddress;
  };
  languages: string[] | null;
  treatsChildren: boolean | null;
  minChildrenAge: number | null;
  nextAvailableSlot: string | null;
}

export interface AmbulanceListResponse {
  'hydra:member': Ambulance[];
  'hydra:totalItems': number;
  'hydra:view': {
    '@id': string;
    '@type': string;
    'hydra:first'?: string;
    'hydra:last'?: string;
    'hydra:next'?: string;
  };
}