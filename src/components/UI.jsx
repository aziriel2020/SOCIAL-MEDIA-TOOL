import React from 'react';
import { hex2rgb } from '../utils/helpers';

export const Btn = ({ onClick, disabled, children, accent, small, style = {}, className = '' }) => (
  <button
    onClick={disabled ? undefined : onClick}
    className={className}
    style={{
      background: disabled ? "rgba(255,255,255,0.04)" : accent || "rgba(255,255,255,0.08)",
      color: disabled ? "rgba(255,255,255,0.25)" : accent ? "#000" : "rgba(255,255,255,0.75)",
      border: accent ? "none" : "1px solid rgba(255,255,255,0.1)",
      padding: small ? "6px 14px" : "12px 24px",
      cursor: disabled ? "default" : "pointer",
      fontFamily: "'Space Mono',monospace",
      fontSize: small ? 10 : 12,
      letterSpacing: 1,
      fontWeight: accent ? "bold" : "normal",
      opacity: disabled ? 0.5 : 1,
      borderRadius: 6,
      boxShadow: accent ? `0 4px 14px ${accent}40` : "none",
      transition: "all 0.2s",
      whiteSpace: "nowrap",
      ...style
    }}>
    {children}
  </button>
);

export const SectionTitle = ({ color, children, flexRight = null }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 20, color: color || "rgba(255,255,255,0.5)", letterSpacing: 2 }}>{children}</div>
    {flexRight}
  </div>
);

export const Card = ({ children, accent, style = {}, onClick }) => {
  const rgb = accent ? hex2rgb(accent) : null;
  return (
    <div
      onClick={onClick}
      style={{
        background: rgb ? `rgba(${rgb},0.04)` : "rgba(255,255,255,0.02)",
        border: accent ? `1px solid rgba(${rgb},0.2)` : "1px solid rgba(255,255,255,0.06)",
        padding: 16,
        borderRadius: 8,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.2s',
        ...style
      }}>
      {children}
    </div>
  );
};

export const Badge = ({ children, color = "#00ffcc", style = {} }) => {
  const rgb = hex2rgb(color);
  return (
    <span style={{
      background: `rgba(${rgb},0.15)`,
      color,
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: 10,
      fontFamily: "'Space Mono',monospace",
      fontWeight: "bold",
      letterSpacing: 1,
      ...style
    }}>
      {children}
    </span>
  );
};

export const StatCard = ({ label, value, color = "#00ffcc", icon }) => (
  <div style={{
    background: "rgba(255,255,255,0.03)",
    border: `1px solid rgba(${hex2rgb(color)},0.2)`,
    padding: 20,
    textAlign: "center",
    borderRadius: 8,
  }}>
    {icon && <div style={{ fontSize: 20, marginBottom: 6 }}>{icon}</div>}
    <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.4)", letterSpacing: 2, marginBottom: 8 }}>{label}</div>
    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 36, color, letterSpacing: 2 }}>{value}</div>
  </div>
);

export const ProgressBar = ({ value, max = 100, color = "#00ffcc", height = 6, label }) => {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 10, color: "rgba(255,255,255,0.5)" }}>
          <span>{label}</span>
          <span>{pct.toFixed(0)}%</span>
        </div>
      )}
      <div style={{ height, background: "rgba(255,255,255,0.06)", borderRadius: height / 2, overflow: 'hidden' }}>
        <div style={{ height, width: `${pct}%`, background: color, transition: "width 0.5s", borderRadius: height / 2 }} />
      </div>
    </div>
  );
};

export const TabBar = ({ tabs, active, onChange, color = "#00ffcc" }) => (
  <div style={{ display: "flex", gap: 16, overflowX: "auto", WebkitOverflowScrolling: "touch", paddingBottom: 4 }}>
    {tabs.map(([key, label]) => (
      <button
        key={key}
        onClick={() => onChange(key)}
        style={{
          background: "none",
          border: "none",
          borderBottom: active === key ? `2px solid ${color}` : "2px solid transparent",
          color: active === key ? color : "rgba(255,255,255,0.4)",
          paddingBottom: 10,
          fontFamily: "'Space Mono',monospace",
          fontSize: 11,
          whiteSpace: "nowrap",
          fontWeight: "bold",
          transition: 'all 0.2s',
          cursor: 'pointer'
        }}>
        {label}
      </button>
    ))}
  </div>
);

export const Modal = ({ open, onClose, title, subtitle, color = "#00ffcc", children }) => {
  if (!open) return null;
  const rgb = hex2rgb(color);
  return (
    <div style={{ position: "fixed", inset: 0, background: "#020208", zIndex: 500, display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "20px", borderBottom: `1px solid rgba(${rgb},0.2)`, background: `rgba(${rgb},0.03)` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ flex: 1 }}>
            {subtitle && <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>{subtitle}</div>}
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: "#fff", lineHeight: 1.1 }}>{title}</div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", width: 36, height: 36, borderRadius: 8, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", cursor: 'pointer' }}>X</button>
        </div>
      </div>
      <div style={{ padding: "20px", overflowY: "auto", flex: 1, WebkitOverflowScrolling: "touch" }}>
        {children}
      </div>
    </div>
  );
};

export const EmptyState = ({ icon = "!", title, description, action, onAction }) => (
  <div style={{ textAlign: 'center', padding: '60px 20px', color: "rgba(255,255,255,0.4)" }}>
    <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.3 }}>{icon}</div>
    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, color: "rgba(255,255,255,0.6)", marginBottom: 8 }}>{title}</div>
    {description && <div style={{ fontSize: 12, marginBottom: 20, maxWidth: 400, margin: '0 auto 20px' }}>{description}</div>}
    {action && <Btn accent="#00ffcc" onClick={onAction}>{action}</Btn>}
  </div>
);

export const MockWarning = ({ isMock }) => {
  if (!isMock) return null;
  return (
    <div style={{ background: "rgba(255,68,68,0.1)", border: "1px solid rgba(255,68,68,0.3)", color: "#ff4444", padding: "10px 14px", borderRadius: 6, fontSize: 11, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
      <span>!</span>
      <span><b>Mode Simulation :</b> Données de fallback affichées. Connectez votre clé API pour les données live.</span>
    </div>
  );
};

export const SearchInput = ({ value, onChange, placeholder = "Search..." }) => (
  <div style={{ position: 'relative' }}>
    <input
      type="text"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: '100%',
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "#fff",
        padding: "10px 16px 10px 36px",
        borderRadius: 8,
        fontFamily: "'Space Mono',monospace",
        fontSize: 12,
        outline: 'none'
      }}
    />
    <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: "rgba(255,255,255,0.3)", fontSize: 14 }}>?</span>
  </div>
);

export const Toggle = ({ checked, onChange, label, color = "#00ffcc" }) => (
  <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 12 }}>
    <div
      onClick={(e) => { e.preventDefault(); onChange(!checked); }}
      style={{
        width: 40, height: 22, borderRadius: 11, position: 'relative',
        background: checked ? color : "rgba(255,255,255,0.1)",
        transition: 'background 0.2s', cursor: 'pointer'
      }}>
      <div style={{
        width: 18, height: 18, borderRadius: 9, background: "#fff",
        position: 'absolute', top: 2, left: checked ? 20 : 2,
        transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
      }} />
    </div>
    {label && <span style={{ color: "rgba(255,255,255,0.7)" }}>{label}</span>}
  </label>
);

export const Avatar = ({ name, size = 32, color = "#00ffcc" }) => {
  const rgb = hex2rgb(color);
  const initial = (name || '?')[0].toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `rgba(${rgb},0.2)`, color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: "'Bebas Neue',sans-serif", fontSize: size * 0.45,
      flexShrink: 0
    }}>
      {initial}
    </div>
  );
};
