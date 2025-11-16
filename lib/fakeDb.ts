// lib/fakeDb.ts

import type { Project } from './types';

let projects: Project[] = [
  {
    id: '1',
    unitNumber: '1503',
    buildingName: 'Maple Towers',
    ownerName: 'Alana Smith',
    contractorName: 'Stroycon Group',
    managerName: 'Nazz Khalil',
    title: 'Kitchen & Bath Renovation',
    description: 'Full kitchen + ensuite remodel with new millwork, tile, and fixtures.',
    status: 'in_progress',
    startDate: '2025-11-01',
    endDate: undefined,
    createdAt: '2025-10-15'
  },
  {
    id: '2',
    unitNumber: '803',
    buildingName: 'Lakeside Residence',
    ownerName: 'Lucas Johnson',
    contractorName: 'EDO Reno',
    managerName: 'Property Management Inc.',
    title: 'Flooring Replacement',
    description: 'Replace carpet with engineered hardwood with underlayment.',
    status: 'approved',
    startDate: undefined,
    endDate: undefined,
    createdAt: '2025-10-20'
  }
];

export function getProjects(): Project[] {
  return projects;
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

export function addProject(p: Project): Project {
  projects = [...projects, p];
  return p;
}
