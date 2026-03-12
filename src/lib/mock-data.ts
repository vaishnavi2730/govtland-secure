
import { LandRecord, LandAlert } from './types';

export const INITIAL_LAND_RECORDS: LandRecord[] = [
  {
    id: '1',
    district: 'Chennai',
    taluk: 'Ambattur',
    village: 'Padi',
    surveyNumber: '124',
    landType: 'Commercial',
    landArea: 1.5,
    latitude: 13.0889,
    longitude: 80.1852,
    department: 'Revenue',
    status: 'ENCROACHED',
    remarks: 'Unauthorized building structures found',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    district: 'Madurai',
    taluk: 'Vadipatti',
    village: 'Alanganallur',
    surveyNumber: '45/2',
    landType: 'Agricultural',
    landArea: 5.2,
    latitude: 10.0524,
    longitude: 78.1408,
    department: 'PWD',
    status: 'SECURE',
    remarks: 'Maintained by department',
    createdAt: '2024-02-10T14:30:00Z'
  },
  {
    id: '3',
    district: 'Coimbatore',
    taluk: 'Sulur',
    village: 'Karumathampatti',
    surveyNumber: '891',
    landType: 'Residential',
    landArea: 0.75,
    latitude: 11.0168,
    longitude: 76.9558,
    department: 'Housing Board',
    status: 'SECURE',
    remarks: 'Fencing complete',
    createdAt: '2024-03-05T09:15:00Z'
  }
];

export const INITIAL_ALERTS: LandAlert[] = [
  {
    id: 'a1',
    landId: '1',
    surveyNumber: '124',
    village: 'Padi',
    message: 'Warning: Possible Encroachment detected on Survey No 124, Village: Padi.',
    timestamp: '2024-01-15T10:05:00Z',
    status: 'NEW'
  }
];
