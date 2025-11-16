// app/dashboard/page.tsx

import { getProjects } from '@lib/fakeDb';
import { capitalize, formatDate } from '@lib/utils';
import type { Role } from '@lib/types';
import Link from 'next/link';

interface DashboardPageProps {
  searchParams: {
    role?: string;
  };
}

function roleLabel(role: Role): string {
  switch (role) {
    case 'owner':
      return 'Owner / Resident Dashboard';
    case 'contractor':
      return 'Contractor Dashboard';
    case 'manager':
      return 'Property Manager Dashboard';
    default:
      return 'Dashboard';
  }
}

export default function DashboardPage({ searchParams }: DashboardPageProps) {
  const roleParam = (searchParams.role || 'owner') as Role;
  const projects = getProjects();

  return (
    <div className="card">
      <h2>{roleLabel(roleParam)}</h2>
      <p style={{ marginBottom: '1.5rem', color: '#6b7280', fontSize: '0.9rem' }}>
        Viewing all active renovation projects. In a real system this would be filtered by your
        buildings, units, and permissions.
      </p>

      <ul className="list">
        {projects.map((project) => (
          <li key={project.id} className="list-item">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
              <div>
                <Link href={`/projects/${project.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{ fontWeight: 600 }}>{project.title}</div>
                </Link>
                <div style={{ fontSize: '0.85rem', color: '#4b5563', marginTop: '0.1rem' }}>
                  Unit {project.unitNumber} · {project.buildingName}
                </div>
                <div style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '0.35rem' }}>
                  <span>
                    Owner: <strong>{project.ownerName}</strong>
                  </span>
                  {' · '}
                  <span>
                    Contractor: <strong>{project.contractorName}</strong>
                  </span>
                  {project.managerName && (
                    <>
                      {' · '}
                      <span>
                        Manager: <strong>{project.managerName}</strong>
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div style={{ textAlign: 'right', minWidth: '140px' }}>
                <div>
                  <span className="badge">{capitalize(project.status.replace('_', ' '))}</span>
                </div>
                <div style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.35rem' }}>
                  Created: {formatDate(project.createdAt)}
                  <br />
                  Start: {formatDate(project.startDate)}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: '1.5rem' }}>
        <Link href="/" className="button secondary">
          Back to role selection
        </Link>
      </div>
    </div>
  );
}
