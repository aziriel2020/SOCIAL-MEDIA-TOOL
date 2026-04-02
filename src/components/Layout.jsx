import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { formatNumber } from '../utils/helpers';

const NAV_ITEMS = [
  { path: '/', label: 'DASHBOARD', icon: 'D' },
  { path: '/content', label: 'AI CONTENT', icon: 'C' },
  { path: '/schedule', label: 'SCHEDULE', icon: 'S' },
  { path: '/media', label: 'MEDIA', icon: 'M' },
  { path: '/inbox', label: 'INBOX', icon: 'I' },
  { path: '/analytics', label: 'ANALYTICS', icon: 'A' },
  { path: '/listening', label: 'LISTENING', icon: 'L' },
  { path: '/team', label: 'TEAM', icon: 'T' },
  { path: '/ads', label: 'ADS', icon: '$' },
  { path: '/settings', label: 'SETTINGS', icon: '*' },
];

export function Layout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { postedCount, draftCount, totalViews, inboxMessages } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const unreadCount = (inboxMessages || []).filter(m => !m.read).length;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#020208' }}>
      {/* Mobile header */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 56, zIndex: 1000,
        background: 'rgba(2,2,8,0.95)', borderBottom: '1px solid rgba(0,255,204,0.1)',
        display: 'none', alignItems: 'center', padding: '0 16px', justifyContent: 'space-between',
        backdropFilter: 'blur(10px)',
      }}
        className="mobile-header">
        <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{
          background: 'none', border: 'none', color: '#00ffcc', fontSize: 20, cursor: 'pointer', padding: 8
        }}>
          {sidebarOpen ? 'X' : '='}
        </button>
        <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "#00ffcc", letterSpacing: 3 }}>
          GROKSOCIAL
        </div>
        <div style={{ width: 36 }} />
      </div>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 998 }}
          className="sidebar-overlay"
        />
      )}

      {/* Sidebar */}
      <nav style={{
        width: 220, flexShrink: 0, background: 'rgba(0,255,204,0.02)',
        borderRight: '1px solid rgba(0,255,204,0.08)', display: 'flex', flexDirection: 'column',
        position: 'fixed', top: 0, bottom: 0, left: 0, zIndex: 999,
        transform: sidebarOpen ? 'translateX(0)' : undefined,
        transition: 'transform 0.3s ease',
      }}
        className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div style={{ padding: '20px 16px', borderBottom: '1px solid rgba(0,255,204,0.1)' }}>
          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#00ffcc", letterSpacing: 4, textShadow: "0 0 20px rgba(0,255,204,0.4)" }}>
            GROKSOCIAL
          </div>
          <div style={{ fontSize: 9, color: "rgba(0,255,204,0.4)", letterSpacing: 1, marginTop: 4 }}>
            JCAY COMMAND CENTER
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
          {NAV_ITEMS.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => { navigate(item.path); setSidebarOpen(false); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  width: '100%', padding: '10px 16px', border: 'none',
                  background: isActive ? 'rgba(0,255,204,0.1)' : 'transparent',
                  color: isActive ? '#00ffcc' : 'rgba(255,255,255,0.5)',
                  fontFamily: "'Space Mono',monospace", fontSize: 11,
                  cursor: 'pointer', textAlign: 'left', letterSpacing: 1,
                  borderLeft: isActive ? '3px solid #00ffcc' : '3px solid transparent',
                  transition: 'all 0.15s',
                  position: 'relative',
                }}>
                <span style={{
                  width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isActive ? 'rgba(0,255,204,0.15)' : 'rgba(255,255,255,0.04)',
                  borderRadius: 4, fontSize: 11, fontWeight: 'bold'
                }}>
                  {item.icon}
                </span>
                {item.label}
                {item.path === '/inbox' && unreadCount > 0 && (
                  <span style={{
                    position: 'absolute', right: 12, background: '#ff4444', color: '#fff',
                    fontSize: 9, padding: '1px 6px', borderRadius: 10, fontWeight: 'bold'
                  }}>
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: "rgba(255,255,255,0.3)", marginBottom: 4 }}>
            <span>Posted</span><span style={{ color: '#22c55e' }}>{postedCount}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: "rgba(255,255,255,0.3)", marginBottom: 4 }}>
            <span>Drafts</span><span>{draftCount}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: "rgba(255,255,255,0.3)" }}>
            <span>Views</span><span style={{ color: '#00e5ff' }}>{formatNumber(totalViews)}</span>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main style={{ flex: 1, marginLeft: 220, minHeight: '100vh' }} className="main-content">
        {children}
      </main>

      <style>{`
        @media (max-width: 768px) {
          .mobile-header { display: flex !important; }
          .sidebar { transform: translateX(-100%); }
          .sidebar.sidebar-open { transform: translateX(0) !important; }
          .main-content { margin-left: 0 !important; padding-top: 56px !important; }
        }
      `}</style>
    </div>
  );
}
