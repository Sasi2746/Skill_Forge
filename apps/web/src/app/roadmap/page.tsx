'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { roadmapApi } from '@/lib/api';

export default function RoadmapPage() {
  const [roadmaps, setRoadmaps] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [targetCompany, setTargetCompany] = useState('');
  const [targetRole, setTargetRole] = useState('Software Developer');
  const [duration, setDuration] = useState(90);
  const [selectedRoadmap, setSelectedRoadmap] = useState<any>(null);

  const handleGenerate = async () => {
    setGenerating(true);
    const res = await roadmapApi.generate({
      targetCompany: targetCompany || undefined,
      targetRole,
      durationDays: duration,
    });
    if (res.success && res.data) {
      setSelectedRoadmap(res.data);
    }
    setGenerating(false);
  };

  const completeStep = async (roadmapId: string, stepId: string) => {
    const res = await roadmapApi.completeStep(roadmapId, stepId);
    if (res.success && selectedRoadmap) {
      setSelectedRoadmap({
        ...selectedRoadmap,
        steps: selectedRoadmap.steps.map((s: any) =>
          s.id === stepId ? { ...s, isCompleted: true } : s
        ),
      });
    }
  };

  return (
    <DashboardLayout>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-lg)' }}>
        🗺️ AI Learning Roadmap
      </h1>

      {!selectedRoadmap ? (
        <>
          {/* Generator Form */}
          <div className="card" style={{ maxWidth: '600px', marginBottom: 'var(--space-xl)' }}>
            <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>
              ✨ Generate Personalized Roadmap
            </h3>

            <div className="input-group">
              <label className="input-label">Target Company (optional)</label>
              <input className="input" placeholder="e.g., Google, Amazon, TCS" value={targetCompany}
                onChange={e => setTargetCompany(e.target.value)} id="roadmap-company" />
            </div>

            <div className="input-group">
              <label className="input-label">Target Role</label>
              <select className="input select" value={targetRole}
                onChange={e => setTargetRole(e.target.value)} id="roadmap-role">
                <option>Software Developer</option>
                <option>Frontend Developer</option>
                <option>Backend Developer</option>
                <option>Full Stack Developer</option>
                <option>Data Scientist</option>
                <option>DevOps Engineer</option>
              </select>
            </div>

            <div className="input-group">
              <label className="input-label">Duration (days)</label>
              <select className="input select" value={duration}
                onChange={e => setDuration(parseInt(e.target.value))} id="roadmap-duration">
                <option value={30}>30 days (Intensive)</option>
                <option value={60}>60 days (Moderate)</option>
                <option value={90}>90 days (Recommended)</option>
                <option value={180}>180 days (Comprehensive)</option>
              </select>
            </div>

            <button className="btn btn-primary btn-lg" style={{ width: '100%' }}
              onClick={handleGenerate} disabled={generating} id="roadmap-generate">
              {generating ? '⏳ Generating with AI...' : '🚀 Generate Roadmap'}
            </button>
          </div>
        </>
      ) : (
        <>
          <button className="btn btn-ghost btn-sm" onClick={() => setSelectedRoadmap(null)}
            style={{ marginBottom: 'var(--space-md)' }}>
            ← Generate New Roadmap
          </button>

          <div className="card" style={{ marginBottom: 'var(--space-lg)' }}>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-xs)' }}>
              {selectedRoadmap.title}
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-md)' }}>
              {selectedRoadmap.description}
            </p>
            <div className="progress-bar" style={{ height: '8px' }}>
              <div className="progress-bar-fill" style={{
                width: `${selectedRoadmap.steps?.length > 0
                  ? (selectedRoadmap.steps.filter((s: any) => s.isCompleted).length / selectedRoadmap.steps.length) * 100
                  : 0}%`
              }} />
            </div>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginTop: 'var(--space-xs)' }}>
              {selectedRoadmap.steps?.filter((s: any) => s.isCompleted).length || 0} / {selectedRoadmap.steps?.length || 0} steps completed
            </p>
          </div>

          {/* Steps */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            {selectedRoadmap.steps?.map((step: any, i: number) => (
              <div key={step.id} className="card" style={{
                display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
                opacity: step.isCompleted ? 0.6 : 1,
                borderLeft: step.isCompleted ? '3px solid var(--color-success)' : '3px solid var(--color-border)',
              }}>
                <button
                  className={`question-status ${step.isCompleted ? 'solved' : ''}`}
                  onClick={() => !step.isCompleted && completeStep(selectedRoadmap.id, step.id)}
                  style={{ cursor: step.isCompleted ? 'default' : 'pointer' }}
                >
                  {step.isCompleted ? '✓' : ''}
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', fontWeight: 600 }}>Day {step.day}</span>
                    <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, textDecoration: step.isCompleted ? 'line-through' : 'none' }}>
                      {step.title}
                    </h4>
                  </div>
                  {step.description && (
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{step.description}</p>
                  )}
                </div>
                {step.duration && (
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', flexShrink: 0 }}>
                    ⏱️ {step.duration}m
                  </span>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
