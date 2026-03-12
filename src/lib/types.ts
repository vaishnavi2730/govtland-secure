
export type LandStatus = 'SECURE' | 'ENCROACHED' | 'DISPUTED' | 'DEVELOPED';

export interface LandRecord {
  id: string;
  district: string;
  taluk: string;
  village: string;
  surveyNumber: string;
  landType: string;
  landArea: number;
  latitude: number;
  longitude: number;
  department: string;
  status: LandStatus;
  remarks: string;
  createdAt: string;
}

export interface LandAlert {
  id: string;
  landId: string;
  message: string;
  timestamp: string;
  surveyNumber: string;
  village: string;
  status: 'NEW' | 'REVIEWED' | 'RESOLVED';
}
