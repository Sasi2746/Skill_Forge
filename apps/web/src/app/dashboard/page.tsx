'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { analyticsApi } from '@/lib/api';

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));

    async function fetchData() {
      const res = await analyticsApi.getOverview();
      if (res.success) setData(res.data);
      setLoading(false);
    }
    fetchData();
  }, []);

  const stats = [
    { icon: '✅', label: 'Questions Solved', value: data?.totalQuestionsSolved || 0, bg: 'var(--color-success-light)', color: 'var(--color-success)' },
    { icon: '🔥', label: 'Current Streak', value: `${data?.currentStreak || 0} days`, bg: 'var(--color-warning-light)', color: 'var(--color-warning)' },
    { icon: '⏱️', label: 'Hours Studied', value: Math.round((data?.totalMinutesStudied || 0) / 60), bg: 'var(--color-primary-light)', color: 'var(--color-primary)' },
    { icon: '📊', label: 'Readiness Score', value: `${Math.round(data?.placementReadiness?.overall || 0)}%`, bg: 'var(--color-secondary-light)', color: 'var(--color-secondary)' },
  ];

  const readinessScore = Math.round(data?.placementReadiness?.overall || 0);
  const circumference = 2 * Math.PI * 52;
  const dashoffset = circumference - (readinessScore / 100) * circumference;

  return (
    <DashboardLayout>
      {/* Welcome Card */}
      <div className="card" style={{ marginBottom: 'var(--space-lg)', background: 'var(--gradient-card)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--gradient-primary)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
          <div>
            <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-xs)' }}>
              Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || 'Student'}</span>! 👋
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)' }}>
              {data?.currentStreak > 0 ? `🔥 You're on a ${data.currentStreak}-day streak! Keep going!` : 'Start solving problems today to build your streak!'}
            </p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="progress-circle">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <defs>
                  <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <circle className="progress-circle-bg" cx="60" cy="60" r="52" />
                <circle className="progress-circle-fill" cx="60" cy="60" r="52"
                  strokeDasharray={circumference}
                  strokeDashoffset={loading ? circumference : dashoffset} />
              </svg>
              <div className="progress-circle-text">
                <div className="progress-circle-value gradient-text">{loading ? '—' : readinessScore}</div>
                <div className="progress-circle-label">Readiness</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="dashboard-grid dashboard-grid-4" style={{ marginBottom: 'var(--space-lg)' }}>
        {stats.map((stat) => (
          <div key={stat.label} className="card stat-card">
            <div className="stat-card-icon" style={{ background: stat.bg, color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-card-info">
              <h3 style={{ color: stat.color }}>{loading ? '—' : stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="dashboard-grid dashboard-grid-2" style={{ marginBottom: 'var(--space-lg)' }}>
        {/* Topic Progress */}
        <div className="card">
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
            📈 Topic Progress
          </h3>
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
              {[1,2,3,4,5].map(i => <div key={i} className="skeleton" style={{ height: '40px' }} />)}
            </div>
          ) : (data?.topicProgress?.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
              {data.topicProgress.slice(0, 6).map((topic: any) => (
                <div key={topic.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{topic.name}</span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{topic.solved}/{topic.totalQuestions}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${topic.totalQuestions > 0 ? (topic.solved / topic.totalQuestions) * 100 : 0}%` }} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', textAlign: 'center', padding: 'var(--space-xl)' }}>
              Start solving problems to see your progress! 🚀
            </p>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="card">
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
            ⚡ Quick Actions
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {[
              { href: '/learn', icon: '📖', label: 'Learn Concepts', desc: 'Master theory before practice' },
              { href: '/demo-test', icon: '📝', label: 'Take Demo Test', desc: 'Test your placement readiness' },
              { href: '/dsa', icon: '🧮', label: 'Practice DSA Problems', desc: 'Solve coding challenges' },
              { href: '/mentor', icon: '🤖', label: 'Ask AI Mentor', desc: 'Get personalized guidance' },
              { href: '/roadmap', icon: '🗺️', label: 'View Roadmap', desc: 'Follow your learning path' },
              { href: '/companies', icon: '🏢', label: 'Company Prep', desc: 'Prepare for specific companies' },
              { href: '/resume', icon: '📄', label: 'Analyze Resume', desc: 'Get AI feedback on your resume' },
              { href: '/analytics', icon: '📊', label: 'View Analytics', desc: 'Track your performance' },
            ].map((action) => (
              <a key={action.href} href={action.href} className="card card-interactive" style={{ padding: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                <span style={{ fontSize: 'var(--text-xl)' }}>{action.icon}</span>
                <div>
                  <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{action.label}</div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{action.desc}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Weak Areas */}
      {data?.weakAreas?.length > 0 && (
        <div className="card" style={{ borderLeft: '3px solid var(--color-warning)' }}>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
            ⚠️ Areas Needing Attention
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {data.weakAreas.map((area: any, i: number) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-sm) 0', borderBottom: i < data.weakAreas.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                <div>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{area.topic}</span>
                  <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{area.suggestion}</p>
                </div>
                <div className="badge badge-hard" style={{ flexShrink: 0 }}>{area.proficiency}%</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
