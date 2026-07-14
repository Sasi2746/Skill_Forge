'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { embeddedQuestions } from '@/data/questions';

const TEST_TYPES = [
  { id: 'quick', name: 'Quick Test', questions: 15, time: 15, icon: '⚡', desc: '15 questions in 15 minutes. Quick assessment.' },
  { id: 'standard', name: 'Standard Test', questions: 30, time: 30, icon: '📝', desc: '30 questions in 30 minutes. Balanced assessment.' },
  { id: 'full', name: 'Full Mock Test', questions: 50, time: 60, icon: '🏆', desc: '50 questions in 60 minutes. Complete placement test.' },
];

const FOCUS_AREAS = [
  { id: 'mixed', name: 'Mixed (All Topics)', icon: '🎯', category: null },
  { id: 'dsa', name: 'DSA', icon: '🧮', category: 'DSA' },
  { id: 'dbms', name: 'DBMS', icon: '🗄️', category: 'DBMS' },
  { id: 'os', name: 'Operating Systems', icon: '🖥️', category: 'OS' },
  { id: 'cn', name: 'Computer Networks', icon: '🌐', category: 'CN' },
  { id: 'oop', name: 'OOP', icon: '🧱', category: 'OOP' },
  { id: 'sql', name: 'SQL', icon: '💾', category: 'SQL' },
  { id: 'aptitude', name: 'Aptitude', icon: '🔢', category: 'APTITUDE_QUANT' },
  { id: 'system-design', name: 'System Design', icon: '🏗️', category: 'SYSTEM_DESIGN' },
];

export default function DemoTestPage() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState('standard');
  const [selectedFocus, setSelectedFocus] = useState('mixed');
  const [isStarting, setIsStarting] = useState(false);

  const testConfig = TEST_TYPES.find(t => t.id === selectedType)!;
  const focusConfig = FOCUS_AREAS.find(f => f.id === selectedFocus)!;

  // Count available questions
  const availableQuestions = focusConfig.category
    ? embeddedQuestions.filter(q => q.category === focusConfig.category || q.category.startsWith(focusConfig.category!))
    : embeddedQuestions;
  const mcqQuestions = availableQuestions.filter(q => q.type === 'MCQ');

  const handleStartTest = () => {
    setIsStarting(true);
    // Encode test config in URL params
    const params = new URLSearchParams({
      type: selectedType,
      focus: selectedFocus,
      questions: String(Math.min(testConfig.questions, mcqQuestions.length)),
      time: String(testConfig.time),
    });
    router.push(`/demo-test/live?${params.toString()}`);
  };

  return (
    <DashboardLayout>
      <div className="demo-test-page">
        {/* Hero */}
        <div className="test-hero">
          <div className="test-hero-content">
            <div className="test-hero-badge">📝 Demo Test</div>
            <h1 className="test-hero-title">Test Your Placement Readiness</h1>
            <p className="test-hero-subtitle">
              Take a timed test anytime to assess your preparation level.
              Questions are randomly selected from our bank of {embeddedQuestions.length}+ questions
              covering all CS topics.
            </p>
          </div>
        </div>

        <div className="test-config-grid">
          {/* Test Type Selection */}
          <div className="test-config-section">
            <h2 className="config-section-title">Choose Test Type</h2>
            <div className="test-type-cards">
              {TEST_TYPES.map(type => (
                <button
                  key={type.id}
                  className={`test-type-card ${selectedType === type.id ? 'active' : ''}`}
                  onClick={() => setSelectedType(type.id)}
                >
                  <span className="test-type-icon">{type.icon}</span>
                  <h3 className="test-type-name">{type.name}</h3>
                  <p className="test-type-desc">{type.desc}</p>
                  <div className="test-type-meta">
                    <span>{type.questions} questions</span>
                    <span>•</span>
                    <span>{type.time} min</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Focus Area Selection */}
          <div className="test-config-section">
            <h2 className="config-section-title">Choose Focus Area</h2>
            <div className="focus-area-grid">
              {FOCUS_AREAS.map(focus => {
                const count = focus.category
                  ? embeddedQuestions.filter(q => q.type === 'MCQ' && (q.category === focus.category || q.category.startsWith(focus.category!))).length
                  : embeddedQuestions.filter(q => q.type === 'MCQ').length;
                return (
                  <button
                    key={focus.id}
                    className={`focus-area-card ${selectedFocus === focus.id ? 'active' : ''}`}
                    onClick={() => setSelectedFocus(focus.id)}
                  >
                    <span className="focus-icon">{focus.icon}</span>
                    <span className="focus-name">{focus.name}</span>
                    <span className="focus-count">{count} Qs</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Test Summary & Start */}
        <div className="test-summary">
          <div className="test-summary-card">
            <h3>Test Configuration</h3>
            <div className="summary-details">
              <div className="summary-row">
                <span className="summary-label">Type:</span>
                <span className="summary-value">{testConfig.icon} {testConfig.name}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Focus:</span>
                <span className="summary-value">{focusConfig.icon} {focusConfig.name}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Questions:</span>
                <span className="summary-value">{Math.min(testConfig.questions, mcqQuestions.length)}</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Duration:</span>
                <span className="summary-value">{testConfig.time} minutes</span>
              </div>
              <div className="summary-row">
                <span className="summary-label">Available Questions:</span>
                <span className="summary-value">{mcqQuestions.length}</span>
              </div>
            </div>

            {mcqQuestions.length < testConfig.questions && (
              <div className="test-warning">
                ⚠️ Only {mcqQuestions.length} questions available. Test will use all of them.
              </div>
            )}

            <button
              className="btn-primary start-test-btn"
              onClick={handleStartTest}
              disabled={isStarting || mcqQuestions.length === 0}
            >
              {isStarting ? '⏳ Preparing Test...' : '🚀 Start Test'}
            </button>

            <p className="test-note">
              The timer starts as soon as the test begins. You can flag questions for review
              and navigate between questions freely.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
