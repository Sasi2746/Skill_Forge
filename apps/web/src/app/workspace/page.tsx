'use client';

import Link from 'next/link';
import DashboardLayout from '@/components/DashboardLayout';

export default function WorkspacePage() {
  return (
    <DashboardLayout>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-lg)' }}>
        💻 Code Workspace
      </h1>
      <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
        <div style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>💡</div>
        <h2 style={{ marginBottom: 'var(--space-sm)' }}>Standalone Code Editor</h2>
        <p style={{ color: 'var(--color-text-secondary)', maxWidth: '400px', margin: '0 auto var(--space-lg)' }}>
          Use the code editor within DSA questions for now. A standalone playground is coming soon.
        </p>
        <Link href="/dsa" className="btn btn-primary btn-lg">
          🧮 Go to DSA Practice
        </Link>
      </div>
    </DashboardLayout>
  );
}
