// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Condo Reno Hub',
  description: 'Condo renovation management between contractor, property manager and owners.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <header className="app-header">
            <h1>Condo Reno Hub</h1>
          </header>
          <main className="app-main">{children}</main>
        </div>
      </body>
    </html>
  );
}
