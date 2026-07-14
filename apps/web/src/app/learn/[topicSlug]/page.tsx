'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { getConceptBySlug } from '@/data/concepts';
import { getQuestionsByTopic, type EmbeddedQuestion } from '@/data/questions';
import Link from 'next/link';

function QuizSection({ questions }: { questions: EmbeddedQuestion[] }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(0);

  if (questions.length === 0) {
    return (
      <div className="quiz-empty">
        <p>No practice questions available for this topic yet.</p>
      </div>
    );
  }

  const question = questions[currentQ];
  if (!question) return null;

  const handleSelect = (optionIndex: number) => {
    if (showExplanation) return;
    setSelected(optionIndex);
    setShowExplanation(true);
    setCompleted(prev => prev + 1);
    if (optionIndex === question.correctOption) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(prev => prev + 1);
      setSelected(null);
      setShowExplanation(false);
    }
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(prev => prev - 1);
      setSelected(null);
      setShowExplanation(false);
    }
  };

  return (
    <div className="quiz-section">
      <div className="quiz-header">
        <h3>🧪 Test Your Understanding</h3>
        <div className="quiz-progress">
          <span className="quiz-score">Score: {score}/{completed}</span>
          <span className="quiz-count">Question {currentQ + 1} of {questions.length}</span>
        </div>
      </div>

      <div className="quiz-question-card">
        <div className="quiz-question-badges">
          <span className={`difficulty-badge ${question.difficulty.toLowerCase()}`}>
            {question.difficulty}
          </span>
          {question.companyTags.slice(0, 3).map(tag => (
            <span key={tag} className="company-tag">{tag}</span>
          ))}
        </div>

        <p className="quiz-question-text">{question.description}</p>

        <div className="quiz-options">
          {question.options?.map((option, i) => {
            let optionClass = 'quiz-option';
            if (showExplanation) {
              if (i === question.correctOption) optionClass += ' correct';
              else if (i === selected) optionClass += ' incorrect';
            } else if (i === selected) {
              optionClass += ' selected';
            }

            return (
              <button
                key={i}
                className={optionClass}
                onClick={() => handleSelect(i)}
                disabled={showExplanation}
              >
                <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                <span className="option-text">{option}</span>
                {showExplanation && i === question.correctOption && (
                  <span className="option-icon">✓</span>
                )}
                {showExplanation && i === selected && i !== question.correctOption && (
                  <span className="option-icon">✗</span>
                )}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className={`quiz-explanation ${selected === question.correctOption ? 'correct' : 'incorrect'}`}>
            <div className="explanation-header">
              {selected === question.correctOption ? '✅ Correct!' : '❌ Incorrect'}
            </div>
            <p>{question.explanation}</p>
          </div>
        )}

        <div className="quiz-nav">
          <button
            className="btn-secondary"
            onClick={handlePrev}
            disabled={currentQ === 0}
          >
            ← Previous
          </button>
          <button
            className="btn-primary"
            onClick={handleNext}
            disabled={currentQ === questions.length - 1}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ConceptPage() {
  const params = useParams();
  const slug = params?.topicSlug as string;
  const concept = getConceptBySlug(slug);
  const questions = getQuestionsByTopic(slug);
  const [activeSection, setActiveSection] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);

  if (!concept) {
    return (
      <DashboardLayout>
        <div className="concept-not-found">
          <h2>Topic not found</h2>
          <p>The topic &quot;{slug}&quot; does not exist yet.</p>
          <Link href="/learn" className="btn-primary">← Back to Learn</Link>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="concept-page">
        {/* Breadcrumb */}
        <div className="concept-breadcrumb">
          <Link href="/learn">📖 Learn</Link>
          <span className="breadcrumb-sep">›</span>
          <span>{concept.name}</span>
        </div>

        {/* Header */}
        <div className="concept-header">
          <div className="concept-header-left">
            <span className="concept-icon-large">{concept.icon}</span>
            <div>
              <h1 className="concept-title">{concept.name}</h1>
              <p className="concept-desc">{concept.description}</p>
              <div className="concept-meta-row">
                <span className={`difficulty-badge ${concept.difficulty.toLowerCase()}`}>
                  {concept.difficulty}
                </span>
                <span className="concept-meta">⏱️ {concept.estimatedTime}</span>
                <span className="concept-meta">📝 {questions.length} questions</span>
                <span className="concept-meta">📂 {concept.category}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Key Points */}
        <div className="concept-key-points">
          <h2>🎯 Key Points</h2>
          <div className="key-points-grid">
            {concept.keyPoints.map((point, i) => (
              <div key={i} className="key-point-card">
                <span className="key-point-number">{i + 1}</span>
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section Navigation */}
        <div className="concept-section-nav">
          {concept.sections.map((section, i) => (
            <button
              key={i}
              className={`section-nav-btn ${activeSection === i ? 'active' : ''}`}
              onClick={() => { setActiveSection(i); setShowQuiz(false); }}
            >
              {section.title}
            </button>
          ))}
          <button
            className={`section-nav-btn quiz-btn ${showQuiz ? 'active' : ''}`}
            onClick={() => setShowQuiz(true)}
          >
            🧪 Practice Questions ({questions.length})
          </button>
        </div>

        {/* Content Area */}
        {!showQuiz ? (
          <div className="concept-content">
            <h2 className="section-title">{concept.sections[activeSection]?.title}</h2>
            <div className="concept-content-body">
              {renderContent(concept.sections[activeSection]?.content || '')}
            </div>

            {/* Navigation */}
            <div className="section-navigation">
              {activeSection > 0 && (
                <button className="btn-secondary" onClick={() => setActiveSection(prev => prev - 1)}>
                  ← {concept.sections[activeSection - 1]?.title}
                </button>
              )}
              {activeSection < concept.sections.length - 1 ? (
                <button className="btn-primary" onClick={() => setActiveSection(prev => prev + 1)}>
                  {concept.sections[activeSection + 1]?.title} →
                </button>
              ) : (
                <button className="btn-primary" onClick={() => setShowQuiz(true)}>
                  🧪 Practice Questions →
                </button>
              )}
            </div>
          </div>
        ) : (
          <QuizSection questions={questions} />
        )}

        {/* Interview Tips & Common Mistakes */}
        <div className="concept-tips-grid">
          {concept.interviewTips && concept.interviewTips.length > 0 && (
            <div className="tips-card interview-tips">
              <h3>💡 Interview Tips</h3>
              <ul>
                {concept.interviewTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>
          )}
          {concept.commonMistakes && concept.commonMistakes.length > 0 && (
            <div className="tips-card common-mistakes">
              <h3>⚠️ Common Mistakes</h3>
              <ul>
                {concept.commonMistakes.map((mistake, i) => (
                  <li key={i}>{mistake}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Related Topics */}
        {concept.relatedTopics && concept.relatedTopics.length > 0 && (
          <div className="related-topics">
            <h3>📚 Related Topics</h3>
            <div className="related-topics-grid">
              {concept.relatedTopics.map(slug => {
                const related = getConceptBySlug(slug);
                if (!related) return null;
                return (
                  <Link key={slug} href={`/learn/${slug}`} className="related-topic-card">
                    <span className="related-icon">{related.icon}</span>
                    <span className="related-name">{related.name}</span>
                    <span className="related-arrow">→</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

// Simple markdown-like content renderer
function renderContent(content: string) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];
  let inTable = false;
  let tableRows: string[][] = [];
  let key = 0;

  const finishTable = () => {
    if (tableRows.length > 0) {
      elements.push(
        <div key={key++} className="concept-table-wrapper">
          <table className="concept-table">
            <thead>
              <tr>
                {tableRows[0].map((cell, i) => (
                  <th key={i}>{cell.trim()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.slice(2).map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j}>{cell.trim()}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      tableRows = [];
      inTable = false;
    }
  };

  const finishCode = () => {
    elements.push(
      <pre key={key++} className="concept-code">
        <code>{codeLines.join('\n')}</code>
      </pre>
    );
    codeLines = [];
    inCodeBlock = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        finishCode();
      } else {
        if (inTable) finishTable();
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    // Tables
    if (line.includes('|') && line.trim().startsWith('|')) {
      if (!inTable) inTable = true;
      const cells = line.split('|').filter(c => c.trim() !== '');
      if (cells.some(c => /^[-:]+$/.test(c.trim()))) {
        tableRows.push(cells); // separator row
      } else {
        tableRows.push(cells);
      }
      continue;
    } else if (inTable) {
      finishTable();
    }

    // Headers
    if (line.startsWith('### ')) {
      elements.push(<h4 key={key++} className="content-h3">{formatInline(line.slice(4))}</h4>);
    } else if (line.startsWith('## ')) {
      elements.push(<h3 key={key++} className="content-h2">{formatInline(line.slice(3))}</h3>);
    } else if (line.startsWith('# ')) {
      elements.push(<h2 key={key++} className="content-h1">{formatInline(line.slice(2))}</h2>);
    } else if (line.startsWith('- ')) {
      // Collect list items
      const items: string[] = [line.slice(2)];
      while (i + 1 < lines.length && lines[i + 1].startsWith('- ')) {
        i++;
        items.push(lines[i].slice(2));
      }
      elements.push(
        <ul key={key++} className="content-list">
          {items.map((item, idx) => (
            <li key={idx}>{formatInline(item)}</li>
          ))}
        </ul>
      );
    } else if (line.trim() === '') {
      // Skip empty lines
    } else {
      elements.push(<p key={key++} className="content-paragraph">{formatInline(line)}</p>);
    }
  }

  if (inCodeBlock) finishCode();
  if (inTable) finishTable();

  return elements;
}

function formatInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let partKey = 0;

  while (remaining.length > 0) {
    // Bold
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
    // Inline code
    const codeMatch = remaining.match(/`([^`]+)`/);

    type MatchInfo = { index: number; length: number; element: React.ReactNode; type: string };
    const candidates: MatchInfo[] = [];

    if (boldMatch && boldMatch.index !== undefined) {
      candidates.push({ index: boldMatch.index, length: boldMatch[0].length, element: <strong key={`b-${partKey++}`}>{boldMatch[1]}</strong>, type: 'bold' });
    }

    if (codeMatch && codeMatch.index !== undefined) {
      candidates.push({ index: codeMatch.index, length: codeMatch[0].length, element: <code key={`c-${partKey++}`} className="inline-code">{codeMatch[1]}</code>, type: 'code' });
    }

    candidates.sort((a, b) => a.index - b.index);
    const firstMatch = candidates.length > 0 ? candidates[0] : null;

    if (firstMatch) {
      if (firstMatch.index > 0) {
        parts.push(remaining.slice(0, firstMatch.index));
      }
      parts.push(firstMatch.element);
      remaining = remaining.slice(firstMatch.index + firstMatch.length);
    } else {
      parts.push(remaining);
      break;
    }
  }

  return parts;
}
