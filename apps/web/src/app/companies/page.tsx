'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/DashboardLayout';
import { companiesApi } from '@/lib/api';

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    async function fetch() {
      const res = await companiesApi.getAll();
      if (res.success && res.data) setCompanies(res.data as any[]);
      setLoading(false);
    }
    fetch();
  }, []);

  const getDiffClass = (d: string) => d === 'EASY' ? 'badge-easy' : d === 'MEDIUM' ? 'badge-medium' : 'badge-hard';

  const filtered = companies.filter(c =>
    c.name.toLowerCase().includes(filter.toLowerCase()) ||
    (c.industry || '').toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
        <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}>🏢 Company Preparation</h1>
        <input className="input" placeholder="🔍 Search companies..." value={filter}
          onChange={e => setFilter(e.target.value)} style={{ maxWidth: '300px' }} id="company-search" />
      </div>

      {loading ? (
        <div className="dashboard-grid dashboard-grid-3">
          {Array(6).fill(0).map((_, i) => <div key={i} className="card skeleton" style={{ height: '180px' }} />)}
        </div>
      ) : (
        <div className="dashboard-grid dashboard-grid-3">
          {filtered.map(company => (
            <Link key={company.id} href={`/companies/${company.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="card card-interactive card-glow" style={{ height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
                  <div style={{
                    width: '48px', height: '48px', borderRadius: 'var(--radius-md)',
                    background: 'var(--color-bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 'var(--text-xl)', fontWeight: 700, flexShrink: 0,
                  }}>
                    {company.name.charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>{company.name}</h3>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{company.industry}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)', flexWrap: 'wrap' }}>
                  <span className={`badge ${getDiffClass(company.difficulty)}`}>{company.difficulty}</span>
                  {company.averagePackage && (
                    <span className="badge badge-primary">{company.averagePackage}</span>
                  )}
                </div>

                {company.headquarters && (
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                    📍 {company.headquarters}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
