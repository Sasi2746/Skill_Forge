'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (!token || !userData) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userData));
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  // Get page title from pathname
  const getPageTitle = () => {
    const titles: Record<string, string> = {
      '/dashboard': 'Dashboard',
      '/dsa': 'DSA Practice',
      '/mentor': 'AI Mentor',
      '/roadmap': 'My Roadmap',
      '/analytics': 'Analytics',
      '/companies': 'Companies',
      '/resume': 'Resume',
      '/interview': 'Mock Interview',
      '/aptitude': 'Aptitude',
      '/subjects': 'Core Subjects',
      '/workspace': 'Code Editor',
      '/community': 'Community',
      '/settings': 'Settings',
    };
    return titles[pathname] || 'PlacementGPT';
  };

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="animate-spin" style={{ fontSize: '2rem' }}>⏳</div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      {/* Mobile overlay */}
      <div className={`mobile-overlay ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />

      {/* Sidebar */}
      <div className={sidebarOpen ? 'sidebar open' : ''} style={sidebarOpen ? { transform: 'translateX(0)' } : undefined}>
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>
      {!sidebarOpen && <Sidebar />}

      {/* Navbar */}
      <header className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
          <button className="mobile-menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
          <h2 className="navbar-title">{getPageTitle()}</h2>
        </div>
        <div className="navbar-actions">
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>
            👋 {user.name?.split(' ')[0] || 'Student'}
          </span>
          <div className="navbar-avatar" onClick={handleLogout} title="Click to logout">
            {(user.name || 'U').charAt(0).toUpperCase()}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-content">
        {children}
      </main>
    </div>
  );
}
