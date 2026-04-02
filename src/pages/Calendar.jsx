import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { TC, DOW, MONTHS } from '../data/constants';
import { Btn } from '../components/UI';
import { hex2rgb } from '../utils/helpers';

export default function Calendar({ onSelectTrack }) {
  const { statuses, dateMap } = useApp();
  const [monthIdx, setMonth] = useState(0);

  const { year, month, name } = MONTHS[monthIdx];
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells = Array(first).fill(null).concat(Array.from({ length: days }, (_, i) => i + 1));

  const sBg = (s, c) => s === "posted" ? "#22c55e" : s === "ready" ? c : "rgba(255,255,255,0.07)";
  const sFg = s => s === "draft" ? "rgba(255,255,255,0.4)" : "#000";

  return (
    <div className="animate-fade">
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
        <Btn onClick={() => setMonth(m => Math.max(0, m - 1))} disabled={monthIdx === 0} small>&larr;</Btn>
        <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: "#00ffcc", letterSpacing: 4, flex: 1, textAlign: "center", margin: 0 }}>{name}</h2>
        <Btn onClick={() => setMonth(m => Math.min(2, m + 1))} disabled={monthIdx === 2} small>&rarr;</Btn>
      </div>
      <div style={{ overflowX: "auto", paddingBottom: 15 }}>
        <div style={{ minWidth: 700 }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, marginBottom: 4 }}>
            {DOW.map(d => <div key={d} style={{ textAlign: "center", padding: "5px 0", fontSize: 10, color: "rgba(0,255,204,0.4)", letterSpacing: 1 }}>{d}</div>)}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
            {cells.map((d, i) => {
              if (!d) return <div key={`e${i}`} style={{ minHeight: 100, background: "rgba(255,255,255,0.01)", borderRadius: 6 }} />;
              const ds = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
              const tr = dateMap[ds]; const col = tr ? (TC[tr.theme] || "#00ffcc") : null; const rgb = col ? hex2rgb(col) : null;
              const st = tr ? (statuses[tr.id] || "draft") : null;
              return (
                <div key={d} onClick={() => { if (tr) onSelectTrack(tr); }}
                  style={{ minHeight: 100, background: tr ? `rgba(${rgb},0.08)` : "rgba(255,255,255,0.02)", border: tr ? `1px solid rgba(${rgb},0.3)` : "1px solid rgba(255,255,255,0.05)", padding: 8, cursor: tr ? "pointer" : "default", borderRadius: 6, position: "relative" }}>
                  <div style={{ fontSize: 12, color: tr ? col : "rgba(255,255,255,0.2)", marginBottom: 4 }}>{d}</div>
                  {tr && <>
                    <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)" }}>#{tr.num}</div>
                    <div style={{ fontSize: 10, color: "#fff", marginTop: 4, lineHeight: 1.3 }}>{tr.title.length > 14 ? tr.title.slice(0, 13) + "..." : tr.title}</div>
                    <div style={{ position: "absolute", bottom: 6, right: 6, fontSize: 8, padding: "2px 6px", background: sBg(st, col), color: sFg(st), borderRadius: 4 }}>{st?.toUpperCase()}</div>
                  </>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
