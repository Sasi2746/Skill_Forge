'use client';

import DashboardLayout from '@/components/DashboardLayout';

export default function InterviewPage() {
  const interviewTypes = [
    { icon: '💻', title: 'Technical Interview', desc: 'DSA and problem-solving questions', difficulty: 'HARD', available: true },
    { icon: '🏢', title: 'HR Interview', desc: 'Behavioral and situational questions', difficulty: 'MEDIUM', available: true },
    { icon: '🧠', title: 'System Design', desc: 'Architecture and design discussions', difficulty: 'HARD', available: false },
    { icon: '🎯', title: 'Coding Round', desc: 'Timed coding challenges', difficulty: 'MEDIUM', available: true },
    { icon: '📋', title: 'Company Specific', desc: 'Tailored to target company', difficulty: 'MEDIUM', available: false },
  ];

  const getDiffClass = (d: string) => d === 'EASY' ? 'badge-easy' : d === 'MEDIUM' ? 'badge-medium' : 'badge-hard';

  return (
    <DashboardLayout>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-lg)' }}>
        🎯 Mock Interview Practice
      </h1>

      <div className="dashboard-grid dashboard-grid-2" style={{ marginBottom: 'var(--space-lg)' }}>
        {interviewTypes.map(type => (
          <div key={type.title} className={`card ${type.available ? 'card-interactive card-glow' : ''}`}
            style={{ opacity: type.available ? 1 : 0.6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
              <div style={{ fontSize: 'var(--text-2xl)' }}>{type.icon}</div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700 }}>{type.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{type.desc}</p>
              </div>
              <span className={`badge ${getDiffClass(type.difficulty)}`}>{type.difficulty}</span>
            </div>
            <button className={`btn ${type.available ? 'btn-primary' : 'btn-secondary'}`} style={{ width: '100%' }}
              disabled={!type.available}>
              {type.available ? '▶ Start Interview' : '🔒 Coming Soon'}
            </button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
