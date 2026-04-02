import React, { useState, useMemo } from 'react';
import { useApp } from '../contexts/AppContext';
import { TRACKS } from '../data/tracks';
import { TC, ALBUM_COVER_PROMPT } from '../data/constants';
import { Card, Btn, SectionTitle, SearchInput, Badge } from '../components/UI';
import { hex2rgb, copyToClipboard } from '../utils/helpers';

export default function Tracks({ onSelectTrack }) {
  const { statuses } = useApp();
  const [filterTheme, setFilt] = useState(null);
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);

  const themes = useMemo(() => [...new Set(TRACKS.map(t => t.theme))], []);
  const filtered = useMemo(() => {
    let list = filterTheme ? TRACKS.filter(t => t.theme === filterTheme) : TRACKS;
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(s) || t.theme.toLowerCase().includes(s) || t.keyLine.toLowerCase().includes(s));
    }
    return list;
  }, [filterTheme, search]);

  const sBg = (s, c) => s === "posted" ? "#22c55e" : s === "ready" ? c : "rgba(255,255,255,0.07)";
  const sFg = s => s === "draft" ? "rgba(255,255,255,0.4)" : "#000";

  return (
    <div className="animate-fade">
      <Card accent="#facc15" style={{ marginBottom: 20, borderLeft: "4px solid #facc15" }}>
        <SectionTitle color="#facc15" flexRight={
          <Btn small accent="#facc15" onClick={() => { copyToClipboard(ALBUM_COVER_PROMPT); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
            {copied ? 'COPIED' : 'COPY PROMPT'}
          </Btn>
        }>ALBUM COVER PROMPT</SectionTitle>
        <div style={{ fontSize: 11, fontFamily: "monospace", color: "rgba(255,255,255,0.7)", lineHeight: 1.6, maxHeight: 60, overflow: 'hidden' }}>{ALBUM_COVER_PROMPT}</div>
      </Card>

      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        <div style={{ flex: 1 }}><SearchInput value={search} onChange={setSearch} placeholder="Search tracks, themes, lyrics..." /></div>
      </div>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
        <button onClick={() => setFilt(null)} style={{ background: !filterTheme ? "rgba(0,255,204,0.1)" : "transparent", border: "1px solid rgba(0,255,204,0.2)", color: "#00ffcc", padding: "6px 12px", borderRadius: 20, fontSize: 10, cursor: 'pointer' }}>ALL</button>
        {themes.map(th => {
          const c = TC[th] || "#00ffcc"; const rgb = hex2rgb(c);
          return <button key={th} onClick={() => setFilt(filterTheme === th ? null : th)} style={{ background: filterTheme === th ? `rgba(${rgb},0.15)` : "transparent", border: `1px solid rgba(${rgb},0.3)`, color: c, padding: "6px 12px", borderRadius: 20, fontSize: 10, cursor: 'pointer' }}>{th}</button>;
        })}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 10 }}>
        {filtered.map(tr => {
          const col = TC[tr.theme] || "#00ffcc"; const st = statuses[tr.id] || "draft";
          return (
            <div key={tr.id} onClick={() => onSelectTrack(tr)} style={{ background: "rgba(255,255,255,0.03)", borderLeft: `4px solid ${col}`, padding: 16, borderRadius: 6, cursor: "pointer" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>#{tr.num} · {tr.scheduledDate}</div>
                <div style={{ fontSize: 9, padding: "2px 6px", background: sBg(st, col), color: sFg(st), borderRadius: 4 }}>{st.toUpperCase()}</div>
              </div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#fff", marginBottom: 6 }}>{tr.title}</div>
              <div style={{ fontSize: 10, color: col, marginBottom: 8 }}>{tr.theme}</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", fontStyle: "italic" }}>"{tr.keyLine}"</div>
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 8 }}>
                {tr.tags.map(tag => <Badge key={tag} color={col} style={{ fontSize: 8 }}>{tag}</Badge>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
