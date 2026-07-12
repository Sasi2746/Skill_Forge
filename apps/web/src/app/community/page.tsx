'use client';

import DashboardLayout from '@/components/DashboardLayout';

export default function CommunityPage() {
  return (
    <DashboardLayout>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-lg)' }}>
        💬 Community
      </h1>
      <div className="card" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
        <div style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>🚧</div>
        <h2 style={{ marginBottom: 'var(--space-sm)' }}>Community Forum</h2>
        <p style={{ color: 'var(--color-text-secondary)', maxWidth: '400px', margin: '0 auto' }}>
          Discussion forums, peer learning, and leaderboards are coming in Phase 5.
        </p>
      </div>
    </DashboardLayout>
  );
}
