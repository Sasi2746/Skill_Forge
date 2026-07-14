'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { concepts, getCategories } from '@/data/concepts';
import { embeddedQuestions } from '@/data/questions';
import Link from 'next/link';

export default function LearnPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const categories = getCategories();

  const filteredConcepts = selectedCategory
    ? concepts.filter(c => c.category === selectedCategory)
    : concepts;

  const getQuestionCount = (topicSlug: string) =>
    embeddedQuestions.filter(q => q.topicSlug === topicSlug).length;

  return (
    <DashboardLayout>
      <div className="learn-page">
        {/* Hero Section */}
        <div className="learn-hero">
          <div className="learn-hero-content">
            <div className="learn-hero-badge">📖 Learn First, Practice Next</div>
            <h1 className="learn-hero-title">
              Master Every CS Concept
            </h1>
            <p className="learn-hero-subtitle">
              Don&apos;t just solve problems blindly. Understand the theory, learn the patterns, 
              then practice with confidence. Every topic has rich explanations, code examples, 
              and interview tips.
            </p>
            <div className="learn-hero-stats">
              <div className="learn-stat">
                <span className="learn-stat-value">{concepts.length}</span>
                <span className="learn-stat-label">Topics</span>
              </div>
              <div className="learn-stat">
                <span className="learn-stat-value">{embeddedQuestions.length}+</span>
                <span className="learn-stat-label">Questions</span>
              </div>
              <div className="learn-stat">
                <span className="learn-stat-value">{categories.length}</span>
                <span className="learn-stat-label">Categories</span>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="learn-categories">
          <button
            className={`learn-category-chip ${!selectedCategory ? 'active' : ''}`}
            onClick={() => setSelectedCategory(null)}
          >
            All Topics
          </button>
          {categories.map(cat => (
            <button
              key={cat.category}
              className={`learn-category-chip ${selectedCategory === cat.category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(
                selectedCategory === cat.category ? null : cat.category
              )}
            >
              {cat.icon} {cat.label}
              <span className="chip-count">{cat.count}</span>
            </button>
          ))}
        </div>

        {/* Topic Cards Grid */}
        <div className="learn-topics-grid">
          {filteredConcepts.map(concept => {
            const questionCount = getQuestionCount(concept.slug);
            return (
              <Link
                key={concept.slug}
                href={`/learn/${concept.slug}`}
                className="learn-topic-card"
              >
                <div className="learn-topic-card-header">
                  <span className="learn-topic-icon">{concept.icon}</span>
                  <div className="learn-topic-badges">
                    <span className={`difficulty-badge ${concept.difficulty.toLowerCase()}`}>
                      {concept.difficulty}
                    </span>
                  </div>
                </div>
                <h3 className="learn-topic-name">{concept.name}</h3>
                <p className="learn-topic-desc">{concept.description}</p>
                <div className="learn-topic-meta">
                  <span className="learn-meta-item">
                    ⏱️ {concept.estimatedTime}
                  </span>
                  <span className="learn-meta-item">
                    📝 {questionCount} questions
                  </span>
                </div>
                <div className="learn-topic-points">
                  {concept.keyPoints.slice(0, 3).map((point, i) => (
                    <div key={i} className="learn-point">
                      <span className="learn-point-dot">•</span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
                <div className="learn-topic-cta">
                  Start Learning →
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
