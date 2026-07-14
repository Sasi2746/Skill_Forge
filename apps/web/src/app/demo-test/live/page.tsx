'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { embeddedQuestions, type EmbeddedQuestion } from '@/data/questions';

function LiveTestContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const testType = searchParams.get('type') || 'standard';
  const focus = searchParams.get('focus') || 'mixed';
  const questionCount = parseInt(searchParams.get('questions') || '30');
  const timeMinutes = parseInt(searchParams.get('time') || '30');

  const [questions, setQuestions] = useState<EmbeddedQuestion[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [timeLeft, setTimeLeft] = useState(timeMinutes * 60);
  const [isFinished, setIsFinished] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [started, setStarted] = useState(false);

  // Initialize test
  useEffect(() => {
    const focusConfig: Record<string, string | null> = {
      mixed: null, dsa: 'DSA', dbms: 'DBMS', os: 'OS', cn: 'CN',
      oop: 'OOP', sql: 'SQL', aptitude: 'APTITUDE_QUANT', 'system-design': 'SYSTEM_DESIGN',
    };
    const category = focusConfig[focus] || null;

    let pool = embeddedQuestions.filter(q => q.type === 'MCQ');
    if (category) {
      pool = pool.filter(q => q.category === category || q.category.startsWith(category));
    }

    // Shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }

    const selected = pool.slice(0, questionCount);
    setQuestions(selected);
    setAnswers(new Array(selected.length).fill(null));
    setStarted(true);
  }, [focus, questionCount]);

  // Timer
  useEffect(() => {
    if (!started || isFinished) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [started, isFinished]);

  const handleAnswer = (optionIndex: number) => {
    if (isFinished) return;
    setAnswers(prev => {
      const newAnswers = [...prev];
      newAnswers[currentQ] = optionIndex;
      return newAnswers;
    });
  };

  const toggleFlag = () => {
    setFlagged(prev => {
      const newSet = new Set(prev);
      if (newSet.has(currentQ)) newSet.delete(currentQ);
      else newSet.add(currentQ);
      return newSet;
    });
  };

  const clearAnswer = () => {
    setAnswers(prev => {
      const newAnswers = [...prev];
      newAnswers[currentQ] = null;
      return newAnswers;
    });
  };

  const handleSubmit = useCallback(() => {
    setIsFinished(true);
    setShowConfirm(false);

    // Calculate results
    let correct = 0;
    let attempted = 0;
    const categoryScores: Record<string, { correct: number; total: number }> = {};

    questions.forEach((q, i) => {
      if (!categoryScores[q.category]) {
        categoryScores[q.category] = { correct: 0, total: 0 };
      }
      categoryScores[q.category].total++;

      if (answers[i] !== null) {
        attempted++;
        if (answers[i] === q.correctOption) {
          correct++;
          categoryScores[q.category].correct++;
        }
      }
    });

    // Store results in sessionStorage for results page
    sessionStorage.setItem('testResults', JSON.stringify({
      questions,
      answers,
      correct,
      attempted,
      total: questions.length,
      timeUsed: timeMinutes * 60 - timeLeft,
      timeTotal: timeMinutes * 60,
      categoryScores,
      testType,
      focus,
    }));

    router.push('/demo-test/results');
  }, [questions, answers, timeLeft, timeMinutes, testType, focus, router]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const answeredCount = answers.filter(a => a !== null).length;
  const question = questions[currentQ];
  const isLowTime = timeLeft < 300; // less than 5 minutes

  if (!started || questions.length === 0) {
    return (
      <div className="test-loading">
        <div className="spinner" />
        <p>Preparing your test...</p>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div className="live-test-page">
      {/* Top Bar */}
      <div className="test-topbar">
        <div className="test-topbar-left">
          <h2 className="test-topbar-title">
            {testType === 'quick' ? '⚡' : testType === 'full' ? '🏆' : '📝'} Placement Test
          </h2>
          <span className="test-topbar-progress">
            {answeredCount}/{questions.length} answered
          </span>
        </div>
        <div className={`test-timer ${isLowTime ? 'low-time' : ''}`}>
          🕐 {formatTime(timeLeft)}
        </div>
        <button
          className="btn-danger submit-btn"
          onClick={() => setShowConfirm(true)}
        >
          Submit Test
        </button>
      </div>

      <div className="test-content-grid">
        {/* Question Panel */}
        <div className="test-question-panel">
          <div className="test-q-header">
            <span className="test-q-number">Question {currentQ + 1}</span>
            <div className="test-q-badges">
              <span className={`difficulty-badge ${question.difficulty.toLowerCase()}`}>
                {question.difficulty}
              </span>
              <span className="category-badge">{question.category}</span>
            </div>
          </div>

          <p className="test-q-text">{question.description}</p>

          <div className="test-options">
            {question.options?.map((option, i) => (
              <button
                key={i}
                className={`test-option ${answers[currentQ] === i ? 'selected' : ''}`}
                onClick={() => handleAnswer(i)}
              >
                <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>

          <div className="test-q-actions">
            <button className="btn-secondary" onClick={clearAnswer}>
              Clear Answer
            </button>
            <button
              className={`btn-secondary ${flagged.has(currentQ) ? 'flagged' : ''}`}
              onClick={toggleFlag}
            >
              {flagged.has(currentQ) ? '🚩 Unflag' : '🏳️ Flag for Review'}
            </button>
          </div>

          <div className="test-q-nav">
            <button
              className="btn-secondary"
              disabled={currentQ === 0}
              onClick={() => setCurrentQ(prev => prev - 1)}
            >
              ← Previous
            </button>
            <button
              className="btn-primary"
              disabled={currentQ === questions.length - 1}
              onClick={() => setCurrentQ(prev => prev + 1)}
            >
              Next →
            </button>
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="test-nav-panel">
          <h3 className="nav-panel-title">Question Navigator</h3>
          <div className="nav-grid">
            {questions.map((_, i) => {
              let status = 'unanswered';
              if (answers[i] !== null) status = 'answered';
              if (flagged.has(i)) status = 'flagged';
              if (i === currentQ) status += ' current';

              return (
                <button
                  key={i}
                  className={`nav-cell ${status}`}
                  onClick={() => setCurrentQ(i)}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="nav-legend">
            <div className="legend-item">
              <span className="legend-dot answered"></span> Answered
            </div>
            <div className="legend-item">
              <span className="legend-dot unanswered"></span> Unanswered
            </div>
            <div className="legend-item">
              <span className="legend-dot flagged"></span> Flagged
            </div>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showConfirm && (
        <div className="modal-overlay" onClick={() => setShowConfirm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>🚀 Submit Test?</h3>
            <div className="modal-stats">
              <p>Answered: <strong>{answeredCount}</strong> / {questions.length}</p>
              <p>Unanswered: <strong>{questions.length - answeredCount}</strong></p>
              <p>Flagged: <strong>{flagged.size}</strong></p>
              <p>Time remaining: <strong>{formatTime(timeLeft)}</strong></p>
            </div>
            {questions.length - answeredCount > 0 && (
              <p className="modal-warning">
                ⚠️ You have {questions.length - answeredCount} unanswered questions!
              </p>
            )}
            <div className="modal-actions">
              <button className="btn-secondary" onClick={() => setShowConfirm(false)}>
                Continue Test
              </button>
              <button className="btn-primary" onClick={handleSubmit}>
                Submit Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LiveTestPage() {
  return (
    <Suspense fallback={<div className="test-loading"><div className="spinner" /><p>Loading test...</p></div>}>
      <LiveTestContent />
    </Suspense>
  );
}
