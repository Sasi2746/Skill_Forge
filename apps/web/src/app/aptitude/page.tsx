'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardLayout from '@/components/DashboardLayout';
import { dsaApi } from '@/lib/api';
import { concepts } from '@/data/concepts';
import { getQuestionsByTopic } from '@/data/questions';

const APT_CATEGORIES = ['APTITUDE_QUANT', 'APTITUDE_LOGICAL', 'APTITUDE_VERBAL'];

// Fallback topics
const fallbackTopics = concepts
  .filter(c => APT_CATEGORIES.includes(c.category))
  .map(c => ({
    id: c.slug,
    slug: c.slug,
    name: c.name,
    icon: c.icon,
    category: c.category,
    difficulty: c.difficulty,
    totalQuestions: getQuestionsByTopic(c.slug).length,
    solved: 0,
  }));

export default function AptitudePage() {
  const [topics, setTopics] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'topics' | 'questions'>('topics');

  const fetchTopics = async () => {
    setLoading(true);
    try {
      const res = await dsaApi.getTopics();
      if (res.success && res.data) {
        const aptTopics = (res.data as any[]).filter((t: any) =>
          APT_CATEGORIES.includes(t.category)
        );
        setTopics(aptTopics.length > 0 ? aptTopics : fallbackTopics);
      } else {
        setTopics(fallbackTopics);
      }
    } catch {
      setTopics(fallbackTopics);
    }
    setLoading(false);
  };

  const fetchQuestions = async (topicSlug: string) => {
    setLoading(true);
    setSelectedTopic(topicSlug);
    setView('questions');
    try {
      const res = await dsaApi.getQuestions({ topicSlug, difficulty: selectedDifficulty || undefined });
      if (res.success && res.data && (res.data as any[]).length > 0) {
        setQuestions(res.data as any[]);
      } else {
        const embedded = getQuestionsByTopic(topicSlug)
          .filter(q => !selectedDifficulty || q.difficulty === selectedDifficulty)
          .map(q => ({
            id: q.id, slug: q.id, title: q.title, difficulty: q.difficulty,
            status: 'NOT_STARTED', companyTags: q.companyTags, acceptance: 0, isEmbedded: true,
          }));
        setQuestions(embedded);
      }
    } catch {
      const embedded = getQuestionsByTopic(topicSlug)
        .filter(q => !selectedDifficulty || q.difficulty === selectedDifficulty)
        .map(q => ({
          id: q.id, slug: q.id, title: q.title, difficulty: q.difficulty,
          status: 'NOT_STARTED', companyTags: q.companyTags, acceptance: 0, isEmbedded: true,
        }));
      setQuestions(embedded);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  const getDifficultyClass = (d: string) => d === 'EASY' ? 'badge-easy' : d === 'MEDIUM' ? 'badge-medium' : 'badge-hard';

  return (
    <DashboardLayout>
      {/* Learn Banner */}
      <Link href="/learn" style={{ textDecoration: 'none' }}>
        <div className="card card-interactive" style={{
          marginBottom: 'var(--space-lg)',
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(251, 191, 36, 0.1))',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          display: 'flex', alignItems: 'center', gap: 'var(--space-md)',
        }}>
          <span style={{ fontSize: '2rem' }}>🧠</span>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>Learn Aptitude Formulas</div>
            <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
              Master key formulas and shortcuts before attempting questions →
            </div>
          </div>
        </div>
      </Link>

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
        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
          {view === 'questions' && (
            <>
              {['', 'EASY', 'MEDIUM', 'HARD'].map(d => (
                <button key={d} className={`btn btn-sm ${selectedDifficulty === d ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => { setSelectedDifficulty(d); if (selectedTopic) fetchQuestions(selectedTopic); }}>
                  {d || 'All'}
                </button>
              ))}
            </>
          )}
          {view === 'questions' && selectedTopic && (
            <Link href={`/learn/${selectedTopic}`} className="btn btn-sm btn-secondary">
              📖 Learn
            </Link>
          )}
        </div>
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
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-sm)' }}>
                  {topic.totalQuestions} questions
                </p>
                <Link href={`/learn/${topic.slug}`} onClick={e => e.stopPropagation()}
                  style={{ fontSize: 'var(--text-xs)', color: 'var(--color-primary)', display: 'block', marginBottom: 'var(--space-sm)' }}>
                  📖 Learn First
                </Link>
                <div className="progress-bar" style={{ height: '4px' }}>
                  <div className="progress-bar-fill" style={{ width: `${topic.totalQuestions > 0 ? (topic.solved / topic.totalQuestions) * 100 : 0}%` }} />
                </div>
              </div>
            ))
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
              <Link key={q.id} href={q.isEmbedded ? `/learn/${selectedTopic}` : `/dsa/${q.slug}`} style={{ textDecoration: 'none', color: 'inherit' }}>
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
                    {q.acceptance > 0 ? `${q.acceptance.toFixed(0)}%` : q.isEmbedded ? 'MCQ' : '—'}
                  </span>
                </div>
              </Link>
            ))
          ) : (
            <p style={{ padding: 'var(--space-xl)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
              No questions found for this topic yet. <Link href={`/learn/${selectedTopic}`} style={{ color: 'var(--color-primary)' }}>Learn the concept →</Link>
            </p>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
