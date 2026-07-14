import Link from 'next/link';

const features = [
  { icon: '📖', title: 'Learn First', description: 'Master every CS concept with rich theory, code examples, complexity analysis, and interview tips — before solving a single problem.', color: 'var(--color-primary-light)' },
  { icon: '📝', title: 'Demo Tests', description: 'Take timed mock tests anytime to assess your readiness. Get instant results with category-wise breakdown and weak area analysis.', color: 'var(--color-secondary-light)' },
  { icon: '🧮', title: 'DSA Practice', description: 'Topic-wise coding challenges with AI-powered code review, hints, and detailed solutions across 15+ categories.', color: 'var(--color-success-light)' },
  { icon: '🤖', title: 'AI Career Mentor', description: 'Chat with your personal AI mentor for guidance on DSA concepts, career advice, interview strategies, and study planning.', color: 'var(--color-warning-light)' },
  { icon: '📋', title: 'Smart Roadmaps', description: 'AI-generated personalized learning paths based on your target company, skill level, and timeline.', color: 'var(--color-danger-light)' },
  { icon: '📄', title: 'Resume Analyzer', description: 'Upload your resume for AI-powered ATS scoring, keyword analysis, and section-by-section improvement suggestions.', color: 'var(--color-info-light)' },
  { icon: '🎯', title: 'Mock Interviews', description: 'AI-driven technical, HR, and behavioral interview simulations with real-time feedback and scoring.', color: 'var(--color-primary-light)' },
  { icon: '📊', title: 'Progress Analytics', description: 'Track your learning with streaks, heatmaps, skill proficiency charts, and placement readiness scoring.', color: 'var(--color-secondary-light)' },
  { icon: '🧠', title: 'Aptitude Training', description: 'Practice quantitative, logical reasoning, and verbal ability with timed quizzes and detailed explanations.', color: 'var(--color-success-light)' },
];

const stats = [
  { value: '25+', label: 'CS Topics' },
  { value: '100+', label: 'Practice Questions' },
  { value: '10', label: 'Subject Areas' },
  { value: '100%', label: 'Placement Ready' },
];

export default function LandingPage() {
  return (
    <>
      {/* Navigation */}
      <nav className="landing-nav">
        <div className="landing-nav-logo">
          <span style={{ fontSize: '1.5rem' }}>🚀</span>
          <span className="gradient-text">PlacementGPT</span>
        </div>
        <ul className="landing-nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#companies">Companies</a></li>
          <li><a href="#about">About</a></li>
          <li><Link href="/login" className="btn btn-ghost btn-sm">Login</Link></li>
          <li><Link href="/register" className="btn btn-primary btn-sm">Get Started Free</Link></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge">
            ✨ No University Materials Needed
          </div>
          <h1>
            Your <span className="gradient-text">Complete CS Placement</span> Preparation Platform
          </h1>
          <p>
            Learn every CS concept, practice with 100+ questions, and test your readiness — all in one place. Built so students can get placed without needing any university materials.
          </p>
          <div className="hero-actions">
            <Link href="/register" className="btn btn-primary btn-xl">
              🚀 Start Preparing — It&apos;s Free
            </Link>
            <Link href="/login" className="btn btn-secondary btn-xl">
              Sign In →
            </Link>
          </div>
          <div className="hero-stats">
            {stats.map((stat) => (
              <div key={stat.label} className="hero-stat">
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <h2>Everything You Need in <span className="gradient-text">One Platform</span></h2>
        <p>No more switching between sites. PlacementGPT is your complete placement preparation operating system.</p>
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.title} className="feature-card">
              <div className="feature-icon" style={{ background: feature.color }}>
                {feature.icon}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" id="about">
        <div className="cta-card">
          <h2>Ready to <span className="gradient-text">Transform</span> Your Preparation?</h2>
          <p>Join thousands of students using AI to prepare smarter, not harder. Set your target company and let PlacementGPT guide your journey.</p>
          <Link href="/register" className="btn btn-primary btn-xl">
            🎯 Start Your Journey
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: 'var(--space-xl)',
        borderTop: '1px solid var(--color-border)',
        color: 'var(--color-text-muted)',
        fontSize: 'var(--text-sm)',
      }}>
        <p>© 2026 PlacementGPT. Built with ❤️ for students, by students.</p>
      </footer>
    </>
  );
}
