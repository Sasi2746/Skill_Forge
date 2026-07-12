'use client';

import DashboardLayout from '@/components/DashboardLayout';

export default function ResumePage() {
  return (
    <DashboardLayout>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-lg)' }}>
        📄 Resume Builder & Analyzer
      </h1>

      <div className="dashboard-grid dashboard-grid-2">
        <div className="card card-interactive card-glow" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
          <div style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>📤</div>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-sm)' }}>
            Upload & Analyze Resume
          </h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-lg)' }}>
            Get AI-powered ATS scoring, keyword analysis, and improvement suggestions.
          </p>
          <div style={{
            border: '2px dashed var(--color-border)', borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-xl)', cursor: 'pointer',
            transition: 'border-color var(--transition-fast)',
          }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
              Drag & drop your resume PDF here, or click to browse
            </p>
            <input type="file" accept=".pdf,.doc,.docx" style={{ display: 'none' }} id="resume-upload" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)', marginTop: 'var(--space-md)' }}>
            Supported: PDF, DOC, DOCX • Max 5MB
          </p>
        </div>

        <div className="card card-interactive card-glow" style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
          <div style={{ fontSize: '4rem', marginBottom: 'var(--space-md)' }}>✨</div>
          <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-sm)' }}>
            Build Resume from Scratch
          </h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-sm)', marginBottom: 'var(--space-lg)' }}>
            Create a professional, ATS-friendly resume with our intelligent builder.
          </p>
          <button className="btn btn-primary btn-lg">
            🚀 Start Building
          </button>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-xs)', marginTop: 'var(--space-md)' }}>
            Coming in Phase 3 🔧
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
