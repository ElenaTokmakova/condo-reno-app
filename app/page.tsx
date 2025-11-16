// app/page.tsx

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="card">
      <h2>Welcome to Condo Reno Hub</h2>
      <p>Choose how you want to view the app:</p>

      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', flexWrap: 'wrap' }}>
        <Link href="/dashboard?role=owner" className="button">
          I&apos;m an Owner / Resident
        </Link>
        <Link href="/dashboard?role=contractor" className="button secondary">
          I&apos;m a Contractor
        </Link>
        <Link href="/dashboard?role=manager" className="button secondary">
          I&apos;m a Property Manager
        </Link>
      </div>

      <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: '#6b7280' }}>
        In production, this screen would be replaced by a login tied to your condo / company account
        and role-based permissions.
      </p>
    </div>
  );
}
