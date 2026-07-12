'use client';

import { useEffect, useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { analyticsApi } from '@/lib/api';

export default function AnalyticsPage() {
  const [data, setData] = useState<any>(null);
  const [heatmap, setHeatmap] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      const [overview, hm] = await Promise.all([
        analyticsApi.getOverview(),
        analyticsApi.getHeatmap(),
      ]);
      if (overview.success) setData(overview.data);
      if (hm.success) setHeatmap((hm.data as any[]) || []);
      setLoading(false);
    }
    fetch();
  }, []);

  const readinessCategories = [
    { key: 'dsa', label: 'DSA', icon: '🧮', color: 'var(--color-primary)' },
    { key: 'aptitude', label: 'Aptitude', icon: '🧠', color: 'var(--color-secondary)' },
    { key: 'subjects', label: 'Subjects', icon: '📚', color: 'var(--color-success)' },
    { key: 'resume', label: 'Resume', icon: '📄', color: 'var(--color-warning)' },
    { key: 'interview', label: 'Interview', icon: '🎯', color: 'var(--color-danger)' },
    { key: 'projects', label: 'Projects', icon: '💻', color: 'var(--color-info)' },
  ];

  // Generate heatmap grid (last 52 weeks)
  const generateHeatmapGrid = () => {
    const weeks = [];
    const today = new Date();
    const heatmapMap = new Map(heatmap.map(h => [h.date, h.count]));

    for (let w = 51; w >= 0; w--) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date(today);
        date.setDate(date.getDate() - (w * 7 + (6 - d)));
        const dateStr = date.toISOString().split('T')[0];
        const count = heatmapMap.get(dateStr) || 0;
        week.push({ date: dateStr, count });
      }
      weeks.push(week);
    }
    return weeks;
  };

  const getHeatmapColor = (count: number) => {
    if (count === 0) return 'var(--color-bg-tertiary)';
    if (count <= 2) return 'rgba(59, 130, 246, 0.3)';
    if (count <= 5) return 'rgba(59, 130, 246, 0.5)';
    if (count <= 10) return 'rgba(59, 130, 246, 0.7)';
    return 'var(--color-primary)';
  };

  return (
    <DashboardLayout>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-lg)' }}>
        📈 Performance Analytics
      </h1>

      {loading ? (
        <div className="dashboard-grid dashboard-grid-2">
          {Array(4).fill(0).map((_, i) => <div key={i} className="card skeleton" style={{ height: '200px' }} />)}
        </div>
      ) : (
        <>
          {/* Activity Heatmap */}
          <div className="card" style={{ marginBottom: 'var(--space-lg)', overflowX: 'auto' }}>
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
              🗓️ Activity Heatmap
            </h3>
            <div style={{ display: 'flex', gap: '3px', minWidth: '700px' }}>
              {generateHeatmapGrid().map((week, wi) => (
                <div key={wi} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {week.map((day, di) => (
                    <div key={di} title={`${day.date}: ${day.count} problems`}
                      style={{
                        width: '12px', height: '12px',
                        borderRadius: '2px',
                        background: getHeatmapColor(day.count),
                        transition: 'all var(--transition-fast)',
                        cursor: 'default',
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'center', marginTop: 'var(--space-md)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
              <span>Less</span>
              {[0, 2, 5, 10, 15].map(c => (
                <div key={c} style={{ width: '12px', height: '12px', borderRadius: '2px', background: getHeatmapColor(c) }} />
              ))}
              <span>More</span>
            </div>
          </div>

          {/* Readiness Breakdown */}
          <div className="card" style={{ marginBottom: 'var(--space-lg)' }}>
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>
              🎯 Placement Readiness Breakdown
            </h3>
            <div className="dashboard-grid dashboard-grid-3" style={{ gap: 'var(--space-md)' }}>
              {readinessCategories.map(cat => {
                const score = data?.placementReadiness?.[cat.key] || 0;
                return (
                  <div key={cat.key} style={{
                    padding: 'var(--space-md)', borderRadius: 'var(--radius-md)',
                    background: 'var(--color-bg-tertiary)', textAlign: 'center',
                  }}>
                    <div style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-xs)' }}>{cat.icon}</div>
                    <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-sm)' }}>{cat.label}</div>
                    <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, color: cat.color }}>{score}%</div>
                    <div className="progress-bar" style={{ marginTop: 'var(--space-sm)', height: '4px' }}>
                      <div className="progress-bar-fill" style={{ width: `${score}%`, background: cat.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="dashboard-grid dashboard-grid-2">
            <div className="card">
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
                📊 Recent Activity (Last 7 Days)
              </h3>
              {data?.recentActivity?.slice(0, 7).map((day: any, i: number) => (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: 'var(--space-sm) 0',
                  borderBottom: i < 6 ? '1px solid var(--color-border)' : 'none',
                }}>
                  <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{day.date}</span>
                  <div style={{ display: 'flex', gap: 'var(--space-md)', fontSize: 'var(--text-sm)' }}>
                    <span>✅ {day.questionsSolved}</span>
                    <span style={{ color: 'var(--color-text-muted)' }}>⏱️ {day.minutesStudied}m</span>
                  </div>
                </div>
              )) || (
                <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: 'var(--space-lg)' }}>No activity data yet</p>
              )}
            </div>

            <div className="card">
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
                ⚠️ Weak Areas
              </h3>
              {data?.weakAreas?.length > 0 ? (
                data.weakAreas.map((area: any, i: number) => (
                  <div key={i} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: 'var(--space-sm) 0',
                    borderBottom: i < data.weakAreas.length - 1 ? '1px solid var(--color-border)' : 'none',
                  }}>
                    <span style={{ fontSize: 'var(--text-sm)' }}>{area.topic}</span>
                    <span className="badge badge-hard">{area.proficiency}%</span>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: 'var(--space-lg)' }}>
                  Practice more to identify weak areas 💪
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
