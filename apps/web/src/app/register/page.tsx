'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '',
    college: '', branch: '', yearOfStudy: 1,
    targetCompanies: [] as string[],
    skills: [] as string[],
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const companyOptions = ['Google', 'Amazon', 'Microsoft', 'Meta', 'TCS', 'Infosys', 'Wipro', 'Flipkart', 'Goldman Sachs', 'Adobe'];
  const skillOptions = ['JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'SQL', 'Data Structures', 'Algorithms', 'Machine Learning'];

  const toggleArray = (arr: string[], item: string) => {
    return arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item];
  };

  const handleSubmit = async () => {
    setError('');
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (!data.success) {
        setError(data.error || 'Registration failed');
        return;
      }

      localStorage.setItem('token', data.data.token);
      localStorage.setItem('user', JSON.stringify(data.data.user));
      router.push('/dashboard');
    } catch (err) {
      setError('Unable to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-card" style={{ maxWidth: step > 1 ? '520px' : '440px' }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-lg)' }}>
          <Link href="/" style={{ fontSize: '2rem', textDecoration: 'none' }}>🚀</Link>
        </div>
        <h1>Create Account</h1>
        <p className="subtitle">Step {step} of 3 — {step === 1 ? 'Basic Info' : step === 2 ? 'Academic Details' : 'Your Goals'}</p>

        {/* Step indicator */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: 'var(--space-lg)' }}>
          {[1, 2, 3].map(s => (
            <div key={s} style={{
              flex: 1, height: '4px', borderRadius: '4px',
              background: s <= step ? 'var(--color-primary)' : 'var(--color-bg-tertiary)',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>

        {error && (
          <div style={{
            padding: 'var(--space-md)', borderRadius: 'var(--radius-md)',
            background: 'var(--color-danger-light)', color: 'var(--color-danger)',
            fontSize: 'var(--text-sm)', marginBottom: 'var(--space-md)',
            borderLeft: '3px solid var(--color-danger)',
          }}>
            {error}
          </div>
        )}

        {step === 1 && (
          <>
            <div className="input-group">
              <label className="input-label">Full Name</label>
              <input className="input" placeholder="John Doe" value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})} required id="reg-name" />
            </div>
            <div className="input-group">
              <label className="input-label">Email</label>
              <input type="email" className="input" placeholder="you@example.com" value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})} required id="reg-email" />
            </div>
            <div className="input-group">
              <label className="input-label">Password</label>
              <input type="password" className="input" placeholder="Minimum 6 characters" value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})} required id="reg-password" />
            </div>
            <div className="input-group">
              <label className="input-label">Confirm Password</label>
              <input type="password" className="input" placeholder="Re-enter password" value={formData.confirmPassword}
                onChange={e => setFormData({...formData, confirmPassword: e.target.value})} required id="reg-confirm" />
            </div>
            <button className="btn btn-primary" style={{ width: '100%' }}
              onClick={() => { if (formData.name && formData.email && formData.password) setStep(2); else setError('Please fill all fields'); }}>
              Continue →
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="input-group">
              <label className="input-label">College / University</label>
              <input className="input" placeholder="IIT Bombay" value={formData.college}
                onChange={e => setFormData({...formData, college: e.target.value})} id="reg-college" />
            </div>
            <div className="input-group">
              <label className="input-label">Branch / Department</label>
              <input className="input" placeholder="Computer Science" value={formData.branch}
                onChange={e => setFormData({...formData, branch: e.target.value})} id="reg-branch" />
            </div>
            <div className="input-group">
              <label className="input-label">Year of Study</label>
              <select className="input select" value={formData.yearOfStudy}
                onChange={e => setFormData({...formData, yearOfStudy: parseInt(e.target.value)})} id="reg-year">
                <option value={1}>1st Year</option>
                <option value={2}>2nd Year</option>
                <option value={3}>3rd Year</option>
                <option value={4}>4th Year</option>
                <option value={5}>Post Graduate</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setStep(1)}>← Back</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setStep(3)}>Continue →</button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="input-group">
              <label className="input-label">Target Companies (select all that apply)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
                {companyOptions.map(c => (
                  <button key={c} type="button" className={`badge ${formData.targetCompanies.includes(c) ? 'badge-primary' : ''}`}
                    style={{ cursor: 'pointer', padding: '6px 14px', fontSize: 'var(--text-sm)',
                      background: formData.targetCompanies.includes(c) ? 'var(--color-primary-light)' : 'var(--color-bg-tertiary)',
                      border: `1px solid ${formData.targetCompanies.includes(c) ? 'var(--color-primary)' : 'transparent'}`,
                    }}
                    onClick={() => setFormData({...formData, targetCompanies: toggleArray(formData.targetCompanies, c)})}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Your Skills (select all that apply)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-sm)' }}>
                {skillOptions.map(s => (
                  <button key={s} type="button"
                    style={{ cursor: 'pointer', padding: '6px 14px', fontSize: 'var(--text-sm)', borderRadius: 'var(--radius-full)',
                      background: formData.skills.includes(s) ? 'var(--color-success-light)' : 'var(--color-bg-tertiary)',
                      border: `1px solid ${formData.skills.includes(s) ? 'var(--color-success)' : 'transparent'}`,
                      color: formData.skills.includes(s) ? 'var(--color-success)' : 'var(--color-text-secondary)',
                    }}
                    onClick={() => setFormData({...formData, skills: toggleArray(formData.skills, s)})}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
              <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setStep(2)}>← Back</button>
              <button className="btn btn-primary" style={{ flex: 1 }} disabled={loading} onClick={handleSubmit} id="reg-submit">
                {loading ? '⏳ Creating...' : '🚀 Start Preparing'}
              </button>
            </div>
          </>
        )}

        <p className="auth-footer">
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
