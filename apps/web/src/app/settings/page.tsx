'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { userApi } from '@/lib/api';

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const u = JSON.parse(userData);
      setUser(u);
      setProfile(u.profile || {});
    }
  }, []);

  const handleSave = async () => {
    setSaving(true);
    const res = await userApi.updateProfile({ ...profile, name: user?.name });
    if (res.success) setMessage('✅ Profile saved successfully!');
    else setMessage('❌ Failed to save profile');
    setSaving(false);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <DashboardLayout>
      <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800, marginBottom: 'var(--space-lg)' }}>⚙️ Settings</h1>

      {message && (
        <div className={`toast ${message.includes('✅') ? 'toast-success' : 'toast-error'}`}
          style={{ marginBottom: 'var(--space-md)', position: 'relative' }}>
          {message}
        </div>
      )}

      <div className="card" style={{ maxWidth: '600px' }}>
        <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>Profile Settings</h3>

        <div className="input-group">
          <label className="input-label">College</label>
          <input className="input" value={profile.college || ''} onChange={e => setProfile({...profile, college: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Branch</label>
          <input className="input" value={profile.branch || ''} onChange={e => setProfile({...profile, branch: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">Daily Study Goal (minutes)</label>
          <input className="input" type="number" value={profile.dailyGoalMinutes || 120}
            onChange={e => setProfile({...profile, dailyGoalMinutes: parseInt(e.target.value)})} />
        </div>
        <div className="input-group">
          <label className="input-label">LinkedIn URL</label>
          <input className="input" value={profile.linkedinUrl || ''} onChange={e => setProfile({...profile, linkedinUrl: e.target.value})} />
        </div>
        <div className="input-group">
          <label className="input-label">GitHub URL</label>
          <input className="input" value={profile.githubUrl || ''} onChange={e => setProfile({...profile, githubUrl: e.target.value})} />
        </div>

        <button className="btn btn-primary" onClick={handleSave} disabled={saving} style={{ width: '100%' }}>
          {saving ? '⏳ Saving...' : '💾 Save Settings'}
        </button>
      </div>

      <div className="card" style={{ maxWidth: '600px', marginTop: 'var(--space-lg)', borderLeft: '3px solid var(--color-danger)' }}>
        <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, marginBottom: 'var(--space-sm)', color: 'var(--color-danger)' }}>Danger Zone</h3>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-md)' }}>
          Log out of your account. You&apos;ll need to sign in again to access your data.
        </p>
        <button className="btn btn-danger" onClick={() => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          router.push('/login');
        }}>
          🚪 Log Out
        </button>
      </div>
    </DashboardLayout>
  );
}
