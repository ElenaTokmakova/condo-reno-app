// app/projects/[id]/page.tsx

import { notFound } from 'next/navigation';
import { getProjectById } from '@lib/fakeDb';
import { formatDate, capitalize } from '@lib/utils';

interface ProjectPageProps {
  params: { id: string };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectById(params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="card">
      <h2>
        {project.title}
        <span className="badge" style={{ marginLeft: '0.75rem' }}>
          {capitalize(project.status.replace('_', ' '))}
        </span>
      </h2>

      <div style={{ marginTop: '0.75rem', display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
        <div>
          <div className="field-label">Unit</div>
          <div className="field-value">
            {project.unitNumber} – {project.buildingName}
          </div>
        </div>
        <div>
          <div className="field-label">Owner</div>
          <div className="field-value">{project.ownerName}</div>
        </div>
        <div>
          <div className="field-label">Contractor</div>
          <div className="field-value">{project.contractorName}</div>
        </div>
        <div>
          <div className="field-label">Property Manager</div>
          <div className="field-value">{project.managerName ?? 'N/A'}</div>
        </div>
        <div>
          <div className="field-label">Start date</div>
          <div className="field-value">{formatDate(project.startDate)}</div>
        </div>
        <div>
          <div className="field-label">Created</div>
          <div className="field-value">{formatDate(project.createdAt)}</div>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <div className="field-label">Scope</div>
        <p>{project.description}</p>
      </div>

      <hr style={{ margin: '1.5rem 0', border: 'none', borderTop: '1px solid #e5e7eb' }} />

      <h3>Project sections (MVP placeholders)</h3>
      <ul>
        <li>Approvals – condo approval, permits, insurance, etc.</li>
        <li>Schedule – milestones (demo, inspections, tiling, millwork, final clean).</li>
        <li>Updates & photos – daily or weekly site updates.</li>
        <li>Issues – deficiencies, complaints, damage to common elements.</li>
        <li>Messages – thread between owner, contractor, property manager.</li>
        <li>Change orders – cost and time changes requiring approval.</li>
      </ul>
    </div>
  );
}
