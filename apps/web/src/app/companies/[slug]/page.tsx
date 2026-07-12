'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import DashboardLayout from '@/components/DashboardLayout';
import { companiesApi } from '@/lib/api';

export default function CompanyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [company, setCompany] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      const res = await companiesApi.getDetail(params.slug as string);
      if (res.success && res.data) {
        setCompany(res.data);
      }
      setLoading(false);
    }
    fetch();
  }, [params.slug]);

  const getDifficultyClass = (d: string) => d === 'EASY' ? 'badge-easy' : d === 'MEDIUM' ? 'badge-medium' : 'badge-hard';

  if (loading) {
    return (
      <DashboardLayout>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
          <div className="animate-spin" style={{ fontSize: '2rem' }}>⏳</div>
        </div>
      </DashboardLayout>
    );
  }

  if (!company) {
    return (
      <DashboardLayout>
        <div style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
          <h2>Company not found</h2>
          <button className="btn btn-primary" onClick={() => router.push('/companies')}>← Back to Companies</button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <button className="btn btn-ghost btn-sm" onClick={() => router.push('/companies')} style={{ marginBottom: 'var(--space-md)' }}>
        ← Back to Companies
      </button>

      {/* Hero Section */}
      <div className="card glass-strong" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)', padding: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'center' }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: 'var(--radius-md)',
              background: 'var(--color-bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 'var(--text-2xl)', fontWeight: 800, color: 'var(--color-primary)',
            }}>
              {company.name.charAt(0)}
            </div>
            <div>
              <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800 }}>{company.name}</h1>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
                🏢 {company.industry} • 📍 {company.headquarters || 'Global'}
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
            <span className={`badge ${getDifficultyClass(company.difficulty)}`} style={{ padding: '6px 12px', fontSize: 'var(--text-xs)' }}>
              Difficulty: {company.difficulty}
            </span>
            {company.averagePackage && (
              <span className="badge badge-primary" style={{ padding: '6px 12px', fontSize: 'var(--text-xs)' }}>
                💰 {company.averagePackage}
              </span>
            )}
          </div>
        </div>

        <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.8, color: 'var(--color-text-primary)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-md)' }}>
          {company.description}
        </p>

        <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-sm)', flexWrap: 'wrap' }}>
          {company.website && (
            <a href={company.website} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
              🌐 Visit Careers Page
            </a>
          )}
          <Link href="/dsa" className="btn btn-primary btn-sm">
            🎯 Practice Interview Questions
          </Link>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
        {/* Left Column: Hiring Process */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          <div className="card">
            <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 800, marginBottom: 'var(--space-md)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-sm)' }}>
              ⏳ Hiring Process
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
              {company.hiringProcess && company.hiringProcess.length > 0 ? (
                company.hiringProcess.map((round: any) => (
                  <div key={round.round} className="card-glow" style={{
                    display: 'flex', gap: 'var(--space-md)', background: 'var(--color-bg-tertiary)',
                    borderRadius: 'var(--radius-md)', padding: 'var(--space-md)', borderLeft: '3px solid var(--color-primary)',
                  }}>
                    <div style={{
                      width: '32px', height: '32px', borderRadius: 'var(--radius-full)', background: 'var(--color-primary-light)',
                      color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 'var(--text-sm)', fontWeight: 700, flexShrink: 0,
                    }}>
                      {round.round}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: 'var(--text-base)', fontWeight: 700 }}>{round.type}</h4>
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginTop: '4px' }}>
                        {round.description}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>Hiring process details not available yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Tips & Common Topics */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
          {/* Interview Tips */}
          <div className="card">
            <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 800, marginBottom: 'var(--space-md)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-sm)' }}>
              💡 Interview Tips
            </h2>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', listStyle: 'none' }}>
              {company.tips && company.tips.length > 0 ? (
                company.tips.map((tip: string, i: number) => (
                  <li key={i} style={{ display: 'flex', gap: 'var(--space-sm)', fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>
                    <span style={{ color: 'var(--color-success)' }}>✓</span>
                    <span>{tip}</span>
                  </li>
                ))
              ) : (
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>No tips added yet.</p>
              )}
            </ul>
          </div>

          {/* Common Topics */}
          <div className="card">
            <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 800, marginBottom: 'var(--space-md)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-sm)' }}>
              🎯 Frequently Asked Topics
            </h2>
            <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
              {company.commonTopics && company.commonTopics.length > 0 ? (
                company.commonTopics.map((topic: string) => (
                  <span key={topic} className="badge badge-secondary" style={{ fontSize: 'var(--text-xs)', padding: '6px 12px' }}>
                    {topic}
                  </span>
                ))
              ) : (
                <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>No topics specified.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
