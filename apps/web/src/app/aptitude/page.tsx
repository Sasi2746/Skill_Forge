'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/DashboardLayout';
import { dsaApi } from '@/lib/api';

export default function AptitudePage() {
  const [topics, setTopics] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'topics' | 'questions'>('topics');

  const fetchTopics = async () => {
    setLoading(true);
    const res = await dsaApi.getTopics();
    if (res.success && res.data) {
      const aptTopics = (res.data as any[]).filter((t: any) =>
        ['APTITUDE_QUANT', 'APTITUDE_LOGICAL', 'APTITUDE_VERBAL'].includes(t.category)
      );
      setTopics(aptTopics);
    }
    setLoading(false);
  };

  const fetchQuestions = async (topicSlug: string) => {
    setLoading(true);
    setSelectedTopic(topicSlug);
    setView('questions');
    const res = await dsaApi.getQuestions({ topicSlug, difficulty: selectedDifficulty || undefined });
    if (res.success && res.data) setQuestions(res.data as any[]);
    setLoading(false);
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const getDifficultyClass = (d: string) => d === 'EASY' ? 'badge-easy' : d === 'MEDIUM' ? 'badge-medium' : 'badge-hard';

  return (
    <DashboardLayout>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
        <div>
          {view === 'questions' && (
            <button className="btn btn-ghost btn-sm" onClick={() => { setView('topics'); setSelectedTopic(null); }} style={{ marginBottom: 'var(--space-sm)' }}>
              ← Back to Topics
            </button>
          )}
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 800 }}>
            {view === 'topics' ? '🧠 Aptitude Preparation' : `📝 ${selectedTopic ? topics.find(t => t.slug === selectedTopic)?.name || '' : ''} Questions`}
          </h1>
        </div>
        {view === 'questions' && (
          <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
            {['', 'EASY', 'MEDIUM', 'HARD'].map(d => (
              <button key={d} className={`btn btn-sm ${selectedDifficulty === d ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => { setSelectedDifficulty(d); if (selectedTopic) fetchQuestions(selectedTopic); }}>
                {d || 'All'}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Topics Grid */}
      {view === 'topics' && (
        <div className="dashboard-grid dashboard-grid-3">
          {loading ? (
            Array(6).fill(0).map((_, i) => <div key={i} className="card skeleton" style={{ height: '140px' }} />)
          ) : (
            topics.map(topic => (
              <div key={topic.id} className="card card-interactive card-glow" style={{ textAlign: 'center', cursor: 'pointer' }}
                onClick={() => fetchQuestions(topic.slug)}>
                <div style={{ fontSize: '2.5rem', marginBottom: 'var(--space-sm)' }}>{topic.icon || '📖'}</div>
                <h3 style={{ fontSize: 'var(--text-base)', fontWeight: 700, marginBottom: 'var(--space-xs)' }}>{topic.name}</h3>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-md)' }}>
                  {topic.totalQuestions} questions
                </p>
                <div className="progress-bar" style={{ height: '4px' }}>
                  <div className="progress-bar-fill" style={{ width: `${topic.totalQuestions > 0 ? (topic.solved / topic.totalQuestions) * 100 : 0}%` }} />
                </div>
              </div>
            ))
          )}
          {!loading && topics.length === 0 && (
            <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 'var(--space-3xl)' }}>
              <p style={{ color: 'var(--color-text-muted)' }}>Aptitude topics will appear here once the database is seeded.</p>
            </div>
          )}
        </div>
      )}

      {/* Questions List */}
      {view === 'questions' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {loading ? (
            <div style={{ padding: 'var(--space-lg)' }}>
              {Array(5).fill(0).map((_, i) => <div key={i} className="skeleton" style={{ height: '50px', marginBottom: 'var(--space-sm)' }} />)}
            </div>
          ) : questions.length > 0 ? (
            questions.map((q: any) => (
              <Link key={q.id} href={`/dsa/${q.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="question-row">
                  <div className={`question-status ${q.status === 'SOLVED' ? 'solved' : q.status === 'ATTEMPTED' ? 'attempted' : ''}`}>
                    {q.status === 'SOLVED' ? '✓' : ''}
                  </div>
                  <div className="question-info">
                    <h4>{q.title}</h4>
                    <div className="question-tags">
                      <span className={`badge ${getDifficultyClass(q.difficulty)}`}>{q.difficulty}</span>
                      {q.companyTags?.slice(0, 3).map((tag: string) => (
                        <span key={tag} className="question-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', flexShrink: 0 }}>
                    {q.acceptance > 0 ? `${q.acceptance.toFixed(0)}%` : '—'}
                  </span>
                </div>
              </Link>
            ))
          ) : (
            <p style={{ padding: 'var(--space-xl)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              No questions found for this topic yet. Check back soon! 🔧
            </p>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
