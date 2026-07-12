'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import DashboardLayout from '@/components/DashboardLayout';
import { dsaApi } from '@/lib/api';

const Editor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

const defaultCode: Record<string, string> = {
  javascript: '// Write your solution here\nfunction solution() {\n  \n}\n',
  python: '# Write your solution here\ndef solution():\n    pass\n',
  java: '// Write your solution here\nclass Solution {\n    public static void main(String[] args) {\n        \n    }\n}\n',
  cpp: '// Write your solution here\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n',
};

export default function QuestionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [question, setQuestion] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'solution' | 'submissions'>('description');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useEffect(() => {
    async function fetch() {
      const res = await dsaApi.getQuestion(params.slug as string);
      if (res.success && res.data) {
        setQuestion(res.data);
        setCode(defaultCode[language] || defaultCode.javascript);
      }
      setLoading(false);
    }
    fetch();
  }, [params.slug]);

  useEffect(() => {
    setCode(defaultCode[language] || defaultCode.javascript);
  }, [language]);

  const handleSubmit = async () => {
    if (!question) return;
    if (question.type === 'MCQ' && selectedOption === null) {
      alert('Please select an option first!');
      return;
    }
    setSubmitting(true);
    setResult(null);

    const res = await dsaApi.submitAnswer({
      questionId: question.id,
      code: question.type === 'MCQ' ? undefined : code,
      language: question.type === 'MCQ' ? undefined : language,
      selectedOption: question.type === 'MCQ' ? selectedOption! : undefined,
      timeTaken: 0,
    });

    if (res.success && res.data) {
      const resultData = res.data as any;
      setResult({
        ...resultData,
        explanation: resultData.isCorrect
          ? (resultData.explanation || 'Great job! Your answer is correct. 🎉')
          : (resultData.explanation || 'Incorrect answer. Check the hints or try a different option. ❌'),
      });
    }
    setSubmitting(false);
  };

  const getDifficultyClass = (d: string) => d === 'EASY' ? 'badge-easy' : d === 'MEDIUM' ? 'badge-medium' : 'badge-hard';

  if (loading) {
    return (
      <DashboardLayout>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
          <div className="animate-spin" style={{ fontSize: '2rem' }}>⏳</div>
        </div>
      </DashboardLayout>
    );
  }

  if (!question) {
    return (
      <DashboardLayout>
        <div style={{ textAlign: 'center', padding: 'var(--space-3xl)' }}>
          <h2>Question not found</h2>
          <button className="btn btn-primary" onClick={() => router.push('/dsa')}>← Back to DSA</button>
        </div>
      </DashboardLayout>
    );
  }

  const examples = typeof question.examples === 'string' ? JSON.parse(question.examples) : question.examples;

  return (
    <DashboardLayout>
      <button className="btn btn-ghost btn-sm" onClick={() => router.push('/dsa')} style={{ marginBottom: 'var(--space-md)' }}>
        ← Back to {question.topicName}
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)', minHeight: '70vh' }}>
        {/* Left: Problem Description */}
        <div className="card" style={{ overflow: 'auto', maxHeight: 'calc(100vh - 180px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-md)' }}>
            <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, flex: 1 }}>{question.title}</h2>
            <span className={`badge ${getDifficultyClass(question.difficulty)}`}>{question.difficulty}</span>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: 'var(--space-xs)', marginBottom: 'var(--space-lg)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-sm)' }}>
            {(['description', 'solution', 'submissions'] as const).map(tab => (
              <button key={tab} className={`editor-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <>
              <div style={{ fontSize: 'var(--text-sm)', lineHeight: 1.8, whiteSpace: 'pre-wrap', marginBottom: 'var(--space-lg)' }}>
                {question.description}
              </div>

              {examples?.map((ex: any, i: number) => (
                <div key={i} style={{ marginBottom: 'var(--space-md)', padding: 'var(--space-md)', background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 'var(--space-xs)' }}>Example {i + 1}:</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)' }}>
                    <div><strong>Input:</strong> {ex.input}</div>
                    <div><strong>Output:</strong> {ex.output}</div>
                    {ex.explanation && <div style={{ color: 'var(--color-text-secondary)' }}><strong>Explanation:</strong> {ex.explanation}</div>}
                  </div>
                </div>
              ))}

              {question.constraints && (
                <div style={{ marginTop: 'var(--space-md)' }}>
                  <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-xs)' }}>Constraints:</h4>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', whiteSpace: 'pre-wrap', color: 'var(--color-text-secondary)' }}>
                    {question.constraints}
                  </div>
                </div>
              )}

              {question.companyTags?.length > 0 && (
                <div style={{ marginTop: 'var(--space-lg)' }}>
                  <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-sm)' }}>Companies:</h4>
                  <div style={{ display: 'flex', gap: 'var(--space-xs)', flexWrap: 'wrap' }}>
                    {question.companyTags.map((tag: string) => (
                      <span key={tag} className="badge badge-primary">{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'solution' && (
            <div>
              {question.solution ? (
                <>
                  <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.8, marginBottom: 'var(--space-md)' }}>{question.solution}</p>
                  {question.solutionCode && (
                    <div style={{ background: 'var(--color-bg-tertiary)', borderRadius: 'var(--radius-md)', padding: 'var(--space-md)', overflow: 'auto' }}>
                      <pre style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-sm)', whiteSpace: 'pre-wrap' }}>
                        {question.solutionCode}
                      </pre>
                    </div>
                  )}
                </>
              ) : (
                <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: 'var(--space-xl)' }}>Solution not available yet.</p>
              )}
            </div>
          )}

          {activeTab === 'submissions' && (
            <div>
              {question.previousAttempts?.length > 0 ? (
                question.previousAttempts.map((a: any) => (
                  <div key={a.id} style={{ padding: 'var(--space-md)', borderBottom: '1px solid var(--color-border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span className={`badge ${a.status === 'ACCEPTED' ? 'badge-easy' : 'badge-hard'}`}>{a.status}</span>
                      <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                        {new Date(a.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ color: 'var(--color-text-muted)', textAlign: 'center', padding: 'var(--space-xl)' }}>No submissions yet.</p>
              )}
            </div>
          )}
        </div>

        {/* Right: Code Editor or MCQ Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          {question.type === 'MCQ' ? (
            <div className="card glass-strong" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'var(--space-lg)', minHeight: '450px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--space-sm)' }}>
                <h3 style={{ fontSize: 'var(--text-md)', fontWeight: 700 }}>📋 Multiple Choice Question</h3>
                <button className="btn btn-primary btn-sm" onClick={handleSubmit} disabled={submitting}>
                  {submitting ? '⏳ Submitting...' : '▶ Submit Answer'}
                </button>
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-md)' }}>
                Select the correct option from the choices below:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', flex: 1, justifyContent: 'center' }}>
                {question.options && question.options.length > 0 ? (
                  question.options.map((option: string, index: number) => {
                    const isSelected = selectedOption === index;
                    return (
                      <div
                        key={index}
                        onClick={() => setSelectedOption(index)}
                        className={`card card-interactive ${isSelected ? 'active-mcq' : ''}`}
                        style={{
                          padding: 'var(--space-md)',
                          border: isSelected ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                          background: isSelected ? 'var(--color-primary-light)' : 'var(--color-bg-tertiary)',
                          boxShadow: isSelected ? 'var(--shadow-glow)' : 'none',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--space-md)',
                          borderRadius: 'var(--radius-md)',
                          transition: 'all var(--transition-fast)',
                        }}
                      >
                        <div style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: 'var(--radius-full)',
                          border: isSelected ? '2px solid var(--color-primary)' : '2px solid var(--color-text-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 600,
                          fontSize: 'var(--text-xs)',
                          color: isSelected ? 'var(--color-primary)' : 'var(--color-text-muted)',
                          background: isSelected ? 'var(--color-bg-primary)' : 'transparent',
                          flexShrink: 0,
                        }}>
                          {String.fromCharCode(65 + index)}
                        </div>
                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{option}</div>
                      </div>
                    );
                  })
                ) : (
                  <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)' }}>
                    No options found for this question.
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="editor-container" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              <div className="editor-header">
                <div className="editor-tabs">
                  {['javascript', 'python', 'java', 'cpp'].map(lang => (
                    <button key={lang} className={`editor-tab ${language === lang ? 'active' : ''}`}
                      onClick={() => setLanguage(lang)}>
                      {lang === 'cpp' ? 'C++' : lang.charAt(0).toUpperCase() + lang.slice(1)}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => setCode(defaultCode[language])}>Reset</button>
                  <button className="btn btn-primary btn-sm" onClick={handleSubmit} disabled={submitting}>
                    {submitting ? '⏳ Running...' : '▶ Submit'}
                  </button>
                </div>
              </div>
              <div style={{ flex: 1, minHeight: '400px' }}>
                <Editor
                  height="100%"
                  language={language === 'cpp' ? 'cpp' : language}
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    fontFamily: 'JetBrains Mono, monospace',
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    padding: { top: 16 },
                    lineNumbers: 'on',
                    renderLineHighlight: 'all',
                    wordWrap: 'on',
                  }}
                />
              </div>
            </div>
          )}

          {/* Result */}
          {result && (
            <div className="card" style={{
              borderLeft: `3px solid ${result.isCorrect ? 'var(--color-success)' : 'var(--color-danger)'}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                <span style={{ fontSize: 'var(--text-xl)' }}>{result.isCorrect ? '✅' : '❌'}</span>
                <h4 style={{ color: result.isCorrect ? 'var(--color-success)' : 'var(--color-danger)' }}>
                  {result.isCorrect ? 'Accepted' : 'Not Accepted'}
                </h4>
              </div>
              {result.explanation && (
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{result.explanation}</p>
              )}
            </div>
          )}

          {/* Hints */}
          {question.hints?.length > 0 && (
            <div className="card">
              <h4 style={{ fontSize: 'var(--text-sm)', fontWeight: 600, marginBottom: 'var(--space-sm)' }}>💡 Hints</h4>
              {question.hints.map((hint: string, i: number) => (
                <details key={i} style={{ marginBottom: 'var(--space-xs)' }}>
                  <summary style={{ fontSize: 'var(--text-sm)', cursor: 'pointer', color: 'var(--color-primary)', padding: 'var(--space-xs) 0' }}>
                    Hint {i + 1}
                  </summary>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', paddingLeft: 'var(--space-md)' }}>{hint}</p>
                </details>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
