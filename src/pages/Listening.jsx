import React, { useState } from 'react';
import { Card, SectionTitle, Btn, SearchInput, Badge } from '../components/UI';
import { MOCK_MENTIONS, MOCK_COMPETITORS } from '../data/constants';
import { formatNumber } from '../utils/helpers';

export default function Listening() {
  const [keyword, setKeyword] = useState('');
  const [streams] = useState([
    { id: 's1', name: 'Brand: JCAY', keywords: ['JCAY', 'jcay', '@jcay'], active: true },
    { id: 's2', name: 'Album: Gravity and Glass', keywords: ['gravity and glass', 'gravityandglass'], active: true },
    { id: 's3', name: 'Genre: UK DnB', keywords: ['UK DnB', 'drum and bass', 'deep house UK'], active: false },
  ]);

  return (
    <div className="animate-fade">
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#00e5ff', letterSpacing: 3, margin: '0 0 4px' }}>SOCIAL LISTENING</h2>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>Brand mentions, keyword monitoring, competitor tracking, influencer discovery</div>

      {/* Listening Streams */}
      <SectionTitle color="#00e5ff">ACTIVE LISTENING STREAMS</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 12, marginBottom: 24 }}>
        {streams.map(s => (
          <Card key={s.id} accent={s.active ? '#00e5ff' : null}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 'bold', color: '#fff' }}>{s.name}</span>
              <Badge color={s.active ? '#22c55e' : '#64748b'}>{s.active ? 'LIVE' : 'PAUSED'}</Badge>
            </div>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {s.keywords.map(k => <Badge key={k} color="#00e5ff" style={{ fontSize: 9 }}>{k}</Badge>)}
            </div>
          </Card>
        ))}
        <Card style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 80, cursor: 'pointer', border: '1px dashed rgba(255,255,255,0.1)' }}>
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>+ Add New Stream</span>
        </Card>
      </div>

      {/* Keyword Search */}
      <div style={{ marginBottom: 24 }}>
        <SectionTitle color="#00e5ff">KEYWORD / HASHTAG MONITOR</SectionTitle>
        <div style={{ display: 'flex', gap: 10 }}>
          <div style={{ flex: 1 }}><SearchInput value={keyword} onChange={setKeyword} placeholder="Search a keyword, hashtag, or @mention..." /></div>
          <Btn accent="#00e5ff">SEARCH</Btn>
        </div>
      </div>

      {/* Brand Mentions */}
      <SectionTitle color="#c084fc">RECENT BRAND MENTIONS</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {MOCK_MENTIONS.map((m, i) => (
          <Card key={i} style={{ borderLeft: `3px solid ${m.sentiment === 'positive' ? '#22c55e' : '#fbbf24'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Badge color="#00e5ff" style={{ fontSize: 9 }}>{m.source}</Badge>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{m.sub}</span>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>Vol: {formatNumber(m.volume)}</span>
                <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)' }}>{m.time}</span>
              </div>
            </div>
            <div style={{ fontSize: 12, color: '#fff', lineHeight: 1.6 }}>{m.text}</div>
          </Card>
        ))}
      </div>

      {/* Competitor Watch */}
      <SectionTitle color="#f472b6">COMPETITOR LISTENING</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12, marginBottom: 24 }}>
        {MOCK_COMPETITORS.map((c, i) => (
          <Card key={i} accent="#f472b6">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontWeight: 'bold', fontSize: 14 }}>{c.name}</span>
              <span style={{ color: c.trend === 'up' ? '#22c55e' : c.trend === 'down' ? '#ef4444' : '#fbbf24', fontSize: 12 }}>
                {c.trend === 'up' ? '↑' : c.trend === 'down' ? '↓' : '→'}
              </span>
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{c.followers} followers · {c.engagement} engagement</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>{c.recentPost}</div>
          </Card>
        ))}
      </div>

      {/* Trend Alerts */}
      <Card accent="#facc15">
        <SectionTitle color="#facc15">TREND ALERTS</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { alert: '"JCAY type beat" searches up 340% this week', severity: 'high' },
            { alert: 'Deep house x DnB fusion gaining momentum on TikTok FYP', severity: 'medium' },
            { alert: '#GravityAndGlass mentioned in Mixmag article', severity: 'high' },
            { alert: 'Competitor Bicep announced new EP — potential attention overlap', severity: 'low' },
          ].map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', background: 'rgba(0,0,0,0.3)', borderRadius: 4 }}>
              <Badge color={a.severity === 'high' ? '#ef4444' : a.severity === 'medium' ? '#fbbf24' : '#64748b'} style={{ fontSize: 8 }}>{a.severity.toUpperCase()}</Badge>
              <span style={{ fontSize: 12, color: '#fff' }}>{a.alert}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
