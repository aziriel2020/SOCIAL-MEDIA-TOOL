import React from 'react';
import { useApp } from '../contexts/AppContext';
import { TRACKS } from '../data/tracks';
import { ARCS } from '../data/constants';
import { hex2rgb } from '../utils/helpers';

export default function Arcs({ onSelectTrack }) {
  const { statuses } = useApp();
  return (
    <div className="animate-fade" style={{ display: "grid", gap: 16 }}>
      <div><h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#c084fc', letterSpacing: 3, margin: 0 }}>NARRATIVE ARCS</h2><div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>The 4-arc emotional journey of GRAVITY AND GLASS</div></div>
      {ARCS.map(arc => {
        const rgb = hex2rgb(arc.color);
        const arcTracks = TRACKS.filter(t => arc.tracks.includes(t.id));
        const posted = arcTracks.filter(t => statuses[t.id] === "posted").length;
        const pct = Math.round((posted / arcTracks.length) * 100);
        return (
          <div key={arc.id} style={{ background: `rgba(${rgb},0.05)`, border: `1px solid rgba(${rgb},0.2)`, padding: 20, borderRadius: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, color: arc.color, letterSpacing: 3, marginBottom: 4 }}>{arc.name}</div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", letterSpacing: 1, marginBottom: 8 }}>{arc.period} · {arcTracks.length} tracks</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", lineHeight: 1.6, maxWidth: 550 }}>{arc.desc}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 20 }}>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 38, color: arc.color }}>{pct}%</div>
                <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)" }}>{posted}/{arcTracks.length} POSTED</div>
              </div>
            </div>
            <div style={{ height: 4, background: "rgba(255,255,255,0.06)", marginBottom: 16, borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ height: 4, width: `${pct}%`, background: arc.color, transition: "width .5s" }} />
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {arcTracks.map(tr => {
                const st = statuses[tr.id] || "draft";
                return (
                  <div key={tr.id} onClick={() => onSelectTrack(tr)} style={{
                    padding: "6px 12px", background: st === "posted" ? arc.color : st === "ready" ? `rgba(${rgb},0.2)` : "rgba(255,255,255,0.04)",
                    border: `1px solid rgba(${rgb},0.3)`, cursor: "pointer", fontSize: 9,
                    color: st === "posted" ? "#000" : st === "ready" ? arc.color : "rgba(255,255,255,0.5)", borderRadius: 4
                  }}>#{tr.num} {tr.title}</div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
