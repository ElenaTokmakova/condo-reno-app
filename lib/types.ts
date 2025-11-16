// lib/types.ts

export type Role = 'owner' | 'contractor' | 'manager';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export type ProjectStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'in_progress'
  | 'on_hold'
  | 'completed'
  | 'cancelled';

export interface Project {
  id: string;
  unitNumber: string;
  buildingName: string;
  ownerName: string;
  contractorName: string;
  managerName?: string;
  title: string;
  description: string;
  status: ProjectStatus;
  startDate?: string;
  endDate?: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
