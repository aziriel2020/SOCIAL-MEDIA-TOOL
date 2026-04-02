import React, { useState } from 'react';
import { hex2rgb } from '../utils/helpers';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'D' },
  { id: 'calendar', label: 'Calendar', icon: 'C' },
  { id: 'tracks', label: 'Tracks', icon: 'T' },
  { id: 'arcs', label: 'Arcs', icon: 'A' },
  { id: 'content', label: 'AI Content', icon: 'AI' },
  { id: 'scheduling', label: 'Scheduling', icon: 'S' },
  { id: 'inbox', label: 'Inbox', icon: 'I', badge: 4 },
  { id: 'analytics', label: 'Analytics', icon: 'An' },
  { id: 'listening', label: 'Listening', icon: 'L' },
  { id: 'intelligence', label: 'Intelligence', icon: 'B' },
  { id: 'advertising', label: 'Ads', icon: 'Ad' },
  { id: 'team', label: 'Team', icon: 'Tm' },
  { id: 'settings', label: 'Settings', icon: 'St' },
];

export function Sidebar({ activeView, onNavigate, collapsed, onToggle }) {
  return (
    <div style={{
      width: collapsed ? 60 : 220,
      minHeight: '100vh',
      background: 'rgba(0,0,0,0.4)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.2s',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      height: '100vh',
      overflowY: 'auto',
      zIndex: 100,
    }}>
      {/* Header */}
      <div
        style={{
          padding: collapsed ? '16px 8px' : '20px 16px',
          borderBottom: '1px solid rgba(0,255,204,0.1)',
          cursor: 'pointer',
          textAlign: collapsed ? 'center' : 'left',
        }}
        onClick={onToggle}
      >
        <div style={{
          fontFamily: "'Bebas Neue',sans-serif",
          fontSize: collapsed ? 18 : 22,
          color: '#00ffcc',
          letterSpacing: 3,
          textShadow: '0 0 20px rgba(0,255,204,0.4)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        }}>
          {collapsed ? 'GS' : 'GROKSOCIAL'}
        </div>
        {!collapsed && (
          <div style={{ fontSize: 9, color: 'rgba(0,255,204,0.4)', letterSpacing: 1, marginTop: 2 }}>
            JCAY COMMAND CENTER
          </div>
        )}
      </div>

      {/* Nav Items */}
      <div style={{ flex: 1, padding: '8px 0' }}>
        {NAV_ITEMS.map(item => {
          const isActive = activeView === item.id;
          return (
            <div
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: collapsed ? '12px 0' : '10px 16px',
                margin: '2px 8px',
                borderRadius: 6,
                cursor: 'pointer',
                background: isActive ? 'rgba(0,255,204,0.1)' : 'transparent',
                borderLeft: isActive ? '3px solid #00ffcc' : '3px solid transparent',
                transition: 'all 0.15s',
                justifyContent: collapsed ? 'center' : 'flex-start',
                position: 'relative',
              }}
            >
              <div style={{
                width: 28, height: 28, borderRadius: 6,
                background: isActive ? 'rgba(0,255,204,0.15)' : 'rgba(255,255,255,0.04)',
                color: isActive ? '#00ffcc' : 'rgba(255,255,255,0.4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 'bold', fontFamily: "'Space Mono',monospace",
                flexShrink: 0,
              }}>
                {item.icon}
              </div>
              {!collapsed && (
                <span style={{
                  fontSize: 11,
                  color: isActive ? '#00ffcc' : 'rgba(255,255,255,0.6)',
                  fontWeight: isActive ? 'bold' : 'normal',
                  letterSpacing: 0.5,
                  whiteSpace: 'nowrap',
                }}>
                  {item.label}
                </span>
              )}
              {item.badge && (
                <span style={{
                  position: collapsed ? 'absolute' : 'static',
                  top: collapsed ? 6 : 'auto',
                  right: collapsed ? 6 : 'auto',
                  marginLeft: collapsed ? 0 : 'auto',
                  background: '#ff4444',
                  color: '#fff',
                  fontSize: 9,
                  padding: '1px 5px',
                  borderRadius: 10,
                  fontWeight: 'bold',
                }}>
                  {item.badge}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer */}
      {!collapsed && (
        <div style={{
          padding: '16px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          fontSize: 9,
          color: 'rgba(255,255,255,0.2)',
          textAlign: 'center',
          letterSpacing: 1,
        }}>
          GRAVITY AND GLASS v1.0
        </div>
      )}
    </div>
  );
}
