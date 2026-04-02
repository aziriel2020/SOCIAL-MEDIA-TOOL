import React, { useState, useCallback, useMemo } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppProvider } from './contexts/AppContext';
import { Sidebar } from './components/Sidebar';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useStickyState } from './hooks/useStickyState';
import './index.css';

// Pages
import Dashboard from './pages/Dashboard';
import Calendar from './pages/Calendar';
import Tracks from './pages/Tracks';
import Arcs from './pages/Arcs';
import Analytics from './pages/Analytics';
import Intelligence from './pages/Intelligence';
import ContentEngine from './pages/ContentEngine';
import Inbox from './pages/Inbox';
import Listening from './pages/Listening';
import Scheduling from './pages/Scheduling';
import Team from './pages/Team';
import Settings from './pages/Settings';
import Advertising from './pages/Advertising';
import Onboarding from './pages/Onboarding';
import TrackDetail from './pages/TrackDetail';

function AppShell() {
  const [view, setView] = useState('dashboard');
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useStickyState(false, 'jcay_sidebar');
  const [onboarded, setOnboarded] = useStickyState(false, 'jcay_onboarded');

  const onSelectTrack = useCallback((track) => {
    setSelectedTrack(track);
  }, []);

  const onCloseTrack = useCallback(() => {
    setSelectedTrack(null);
  }, []);

  const onNavigate = useCallback((viewId) => {
    setView(viewId);
  }, []);

  // Keyboard shortcuts
  const shortcuts = useMemo(() => [
    { key: '1', ctrl: true, action: () => setView('dashboard') },
    { key: '2', ctrl: true, action: () => setView('calendar') },
    { key: '3', ctrl: true, action: () => setView('tracks') },
    { key: '4', ctrl: true, action: () => setView('inbox') },
    { key: 'escape', action: () => setSelectedTrack(null) },
    { key: 'b', ctrl: true, action: () => setSidebarCollapsed(p => !p) },
  ], []);
  useKeyboardShortcuts(shortcuts);

  if (!onboarded) {
    return <Onboarding onComplete={() => setOnboarded(true)} />;
  }

  const renderPage = () => {
    switch (view) {
      case 'dashboard': return <Dashboard onNavigate={onNavigate} onSelectTrack={onSelectTrack} />;
      case 'calendar': return <Calendar onSelectTrack={onSelectTrack} />;
      case 'tracks': return <Tracks onSelectTrack={onSelectTrack} />;
      case 'arcs': return <Arcs onSelectTrack={onSelectTrack} />;
      case 'analytics': return <Analytics onSelectTrack={onSelectTrack} />;
      case 'intelligence': return <Intelligence />;
      case 'content': return <ContentEngine onSelectTrack={onSelectTrack} />;
      case 'inbox': return <Inbox />;
      case 'listening': return <Listening />;
      case 'scheduling': return <Scheduling />;
      case 'team': return <Team />;
      case 'settings': return <Settings />;
      case 'advertising': return <Advertising />;
      default: return <Dashboard onNavigate={onNavigate} onSelectTrack={onSelectTrack} />;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#020208' }}>
      <Sidebar
        activeView={view}
        onNavigate={onNavigate}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(p => !p)}
      />
      <div style={{ flex: 1, minWidth: 0, overflowY: 'auto' }}>
        {/* Top Bar */}
        <div style={{
          padding: '12px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          background: 'rgba(0,0,0,0.3)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backdropFilter: 'blur(12px)',
        }}>
          <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: '#00ffcc', letterSpacing: 2 }}>
              {view.toUpperCase().replace('_', ' ')}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>
            <span>Ctrl+B: Toggle Sidebar</span>
            <span>Ctrl+1-4: Quick Nav</span>
            <span>Esc: Close</span>
          </div>
        </div>

        {/* Page Content */}
        <div style={{ padding: 24, paddingBottom: 100 }}>
          {renderPage()}
        </div>
      </div>

      {/* Track Detail Modal */}
      {selectedTrack && (
        <TrackDetail track={selectedTrack} onClose={onCloseTrack} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
