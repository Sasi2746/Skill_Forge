'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { section: 'Main', items: [
    { href: '/dashboard', icon: '📊', label: 'Dashboard' },
    { href: '/learn', icon: '📖', label: 'Learn Concepts' },
    { href: '/mentor', icon: '🤖', label: 'AI Mentor' },
    { href: '/roadmap', icon: '🗺️', label: 'My Roadmap' },
  ]},
  { section: 'Practice', items: [
    { href: '/dsa', icon: '🧮', label: 'DSA Practice' },
    { href: '/aptitude', icon: '🧠', label: 'Aptitude' },
    { href: '/subjects', icon: '📚', label: 'Core Subjects' },
    { href: '/demo-test', icon: '📝', label: 'Demo Test' },
    { href: '/workspace', icon: '💻', label: 'Code Editor' },
  ]},
  { section: 'Career', items: [
    { href: '/companies', icon: '🏢', label: 'Companies' },
    { href: '/resume', icon: '📄', label: 'Resume' },
    { href: '/interview', icon: '🎯', label: 'Mock Interview' },
  ]},
  { section: 'Insights', items: [
    { href: '/analytics', icon: '📈', label: 'Analytics' },
    { href: '/community', icon: '💬', label: 'Community' },
  ]},
];

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🚀</div>
        <h1>PlacementGPT</h1>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((section) => (
          <div key={section.section}>
            <div className="sidebar-section-title">{section.section}</div>
            {section.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`sidebar-link ${pathname === item.href ? 'active' : ''}`}
                onClick={onClose}
              >
                <span className="sidebar-link-icon">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <Link href="/settings" className={`sidebar-link ${pathname === '/settings' ? 'active' : ''}`}>
          <span className="sidebar-link-icon">⚙️</span>
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
