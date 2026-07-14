'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import Link from 'next/link';
import type { EmbeddedQuestion } from '@/data/questions';

interface TestResults {
  questions: EmbeddedQuestion[];
  answers: (number | null)[];
  correct: number;
  attempted: number;
  total: number;
  timeUsed: number;
  timeTotal: number;
  categoryScores: Record<string, { correct: number; total: number }>;
  testType: string;
  focus: string;
}

const CATEGORY_LABELS: Record<string, string> = {
  DSA: 'Data Structures & Algorithms',
  DBMS: 'Database Management',
  SQL: 'SQL',
  OS: 'Operating Systems',
  CN: 'Computer Networks',
  OOP: 'Object-Oriented Programming',
  SYSTEM_DESIGN: 'System Design',
  APTITUDE_QUANT: 'Quantitative Aptitude',
  APTITUDE_LOGICAL: 'Logical Reasoning',
  APTITUDE_VERBAL: 'Verbal Ability',
};

export default function TestResultsPage() {
  const router = useRouter();
  const [results, setResults] = useState<TestResults | null>(null);
  const [showReview, setShowReview] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'incorrect' | 'unanswered'>('all');

  useEffect(() => {
    const stored = sessionStorage.getItem('testResults');
    if (stored) {
      setResults(JSON.parse(stored));
    }
  }, []);

  if (!results) {
    return (
      <DashboardLayout>
        <div className="results-empty">
          <h2>No test results found</h2>
          <p>Take a demo test first to see your results.</p>
          <Link href="/demo-test" className="btn-primary">Take a Test</Link>
        </div>
      </DashboardLayout>
    );
  }

  const percentage = Math.round((results.correct / results.total) * 100);
  const accuracy = results.attempted > 0
    ? Math.round((results.correct / results.attempted) * 100)
    : 0;
  const timeUsedMin = Math.floor(results.timeUsed / 60);
  const timeUsedSec = results.timeUsed % 60;
  const passed = percentage >= 60;

  // Find weak areas
  const weakAreas = Object.entries(results.categoryScores)
    .filter(([, score]) => score.total > 0 && (score.correct / score.total) < 0.5)
    .map(([category, score]) => ({
      category,
      label: CATEGORY_LABELS[category] || category,
      score: Math.round((score.correct / score.total) * 100),
    }))
    .sort((a, b) => a.score - b.score);

  const filteredQuestions = results.questions.map((q, i) => ({ q, i })).filter(({ q, i }) => {
    const answer = results.answers[i];
    if (reviewFilter === 'correct') return answer === q.correctOption;
    if (reviewFilter === 'incorrect') return answer !== null && answer !== q.correctOption;
    if (reviewFilter === 'unanswered') return answer === null;
    return true;
  });

  return (
    <DashboardLayout>
      <div className="results-page">
        {/* Score Header */}
        <div className={`results-hero ${passed ? 'passed' : 'failed'}`}>
          <div className="results-hero-content">
            <div className="results-icon">{passed ? '🎉' : '📚'}</div>
            <h1 className="results-title">
              {passed ? 'Great Job!' : 'Keep Practicing!'}
            </h1>
            <p className="results-subtitle">
              {passed
                ? 'You\'re showing good preparation! Keep going to improve further.'
                : 'You need more practice in some areas. Check the weak areas below.'}
            </p>
          </div>
        </div>

        {/* Score Cards */}
        <div className="results-score-grid">
          <div className="score-card main-score">
            <div className="score-circle" style={{ '--pct': `${percentage}%` } as React.CSSProperties}>
              <span className="score-number">{percentage}%</span>
            </div>
            <div className="score-label">Overall Score</div>
          </div>
          <div className="score-card">
            <div className="score-value">{results.correct}/{results.total}</div>
            <div className="score-label">Correct Answers</div>
          </div>
          <div className="score-card">
            <div className="score-value">{accuracy}%</div>
            <div className="score-label">Accuracy</div>
          </div>
          <div className="score-card">
            <div className="score-value">{results.attempted}/{results.total}</div>
            <div className="score-label">Attempted</div>
          </div>
          <div className="score-card">
            <div className="score-value">{timeUsedMin}m {timeUsedSec}s</div>
            <div className="score-label">Time Used</div>
          </div>
        </div>

        {/* Category-wise Breakdown */}
        <div className="results-section">
          <h2>📊 Category-wise Performance</h2>
          <div className="category-breakdown">
            {Object.entries(results.categoryScores).map(([category, score]) => {
              const pct = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;
              return (
                <div key={category} className="category-bar">
                  <div className="category-bar-header">
                    <span className="category-name">{CATEGORY_LABELS[category] || category}</span>
                    <span className="category-score">{score.correct}/{score.total} ({pct}%)</span>
                  </div>
                  <div className="category-bar-track">
                    <div
                      className={`category-bar-fill ${pct >= 70 ? 'good' : pct >= 40 ? 'medium' : 'poor'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weak Areas */}
        {weakAreas.length > 0 && (
          <div className="results-section">
            <h2>⚠️ Areas Needing Improvement</h2>
            <div className="weak-areas-grid">
              {weakAreas.map(area => (
                <Link
                  key={area.category}
                  href="/learn"
                  className="weak-area-card"
                >
                  <div className="weak-area-name">{area.label}</div>
                  <div className="weak-area-score">{area.score}%</div>
                  <div className="weak-area-action">Learn More →</div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="results-actions">
          <Link href="/demo-test" className="btn-primary">
            🔄 Retake Test
          </Link>
          <button
            className="btn-secondary"
            onClick={() => setShowReview(!showReview)}
          >
            {showReview ? '📋 Hide Review' : '📋 Review Answers'}
          </button>
          <Link href="/learn" className="btn-secondary">
            📖 Study Weak Topics
          </Link>
        </div>

        {/* Question Review */}
        {showReview && (
          <div className="results-review">
            <div className="review-header">
              <h2>📝 Question Review</h2>
              <div className="review-filters">
                {(['all', 'correct', 'incorrect', 'unanswered'] as const).map(filter => (
                  <button
                    key={filter}
                    className={`review-filter-btn ${reviewFilter === filter ? 'active' : ''}`}
                    onClick={() => setReviewFilter(filter)}
                  >
                    {filter === 'all' ? 'All' : filter === 'correct' ? '✅ Correct' : filter === 'incorrect' ? '❌ Wrong' : '⬜ Skipped'}
                  </button>
                ))}
              </div>
            </div>

            <div className="review-questions">
              {filteredQuestions.map(({ q, i }) => {
                const userAnswer = results.answers[i];
                const isCorrect = userAnswer === q.correctOption;
                const isUnanswered = userAnswer === null;

                return (
                  <div key={i} className={`review-question ${isUnanswered ? 'skipped' : isCorrect ? 'correct' : 'incorrect'}`}>
                    <div className="review-q-header">
                      <span className="review-q-number">Q{i + 1}</span>
                      <span className={`review-q-status ${isUnanswered ? 'skipped' : isCorrect ? 'correct' : 'incorrect'}`}>
                        {isUnanswered ? '⬜ Skipped' : isCorrect ? '✅ Correct' : '❌ Wrong'}
                      </span>
                      <span className={`difficulty-badge ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
                    </div>
                    <p className="review-q-text">{q.description}</p>
                    <div className="review-options">
                      {q.options?.map((option, j) => {
                        let cls = 'review-option';
                        if (j === q.correctOption) cls += ' correct-answer';
                        if (j === userAnswer && j !== q.correctOption) cls += ' wrong-answer';
                        return (
                          <div key={j} className={cls}>
                            <span className="option-letter">{String.fromCharCode(65 + j)}</span>
                            <span>{option}</span>
                            {j === q.correctOption && <span className="option-mark">✓</span>}
                            {j === userAnswer && j !== q.correctOption && <span className="option-mark">✗</span>}
                          </div>
                        );
                      })}
                    </div>
                    <div className="review-explanation">
                      <strong>Explanation:</strong> {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
