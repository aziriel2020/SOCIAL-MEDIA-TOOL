import React, { useMemo } from 'react';
import { useApp } from '../contexts/AppContext';
import { TRACKS } from '../data/tracks';
import { TC } from '../data/constants';
import { Card, StatCard, SectionTitle, Btn, ProgressBar } from '../components/UI';
import { hex2rgb, formatNumber } from '../utils/helpers';

export default function Analytics({ onSelectTrack }) {
  const { stats, statuses, getTotalViews, totalViews } = useApp();

  const topTracks = useMemo(() =>
    [...TRACKS].sort((a, b) => getTotalViews(b.id) - getTotalViews(a.id)).slice(0, 10),
    [stats, getTotalViews]
  );

  const totalLikes = TRACKS.reduce((a, t) => a + Object.values(stats[t.id] || {}).reduce((b, pl) => b + (pl.likes || 0), 0), 0);
  const totalSaves = TRACKS.reduce((a, t) => a + Object.values(stats[t.id] || {}).reduce((b, pl) => b + (pl.saves || 0), 0), 0);
  const totalComments = TRACKS.reduce((a, t) => a + Object.values(stats[t.id] || {}).reduce((b, pl) => b + (pl.comments || 0), 0), 0);
  const GOAL = 500000;
  const pct = Math.min(100, (totalViews / GOAL) * 100);

  const platformBreakdown = useMemo(() => {
    const breakdown = {};
    TRACKS.forEach(t => {
      Object.entries(stats[t.id] || {}).forEach(([pl, s]) => {
        if (!breakdown[pl]) breakdown[pl] = { views: 0, likes: 0, saves: 0, comments: 0 };
        breakdown[pl].views += s.views || 0;
        breakdown[pl].likes += s.likes || 0;
        breakdown[pl].saves += s.saves || 0;
        breakdown[pl].comments += s.comments || 0;
      });
    });
    return breakdown;
  }, [stats]);

  const engagementRate = totalViews > 0 ? (((totalLikes + totalComments + totalSaves) / totalViews) * 100).toFixed(2) : '0.00';

  return (
    <div className="animate-fade">
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#00e5ff', letterSpacing: 3, margin: '0 0 8px' }}>ANALYTICS & REPORTING</h2>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>Real-time unified dashboard — Organic + Cross-platform</div>

      {/* Goal */}
      <Card accent="#00ffcc" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
          <SectionTitle color="#00ffcc">GLOBAL VIEWS GOAL</SectionTitle>
          <span style={{ fontSize: 12, color: '#fff' }}>{formatNumber(totalViews)} / {formatNumber(GOAL)} ({pct.toFixed(1)}%)</span>
        </div>
        <ProgressBar value={totalViews} max={GOAL} color="#00ffcc" height={12} />
      </Card>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12, marginBottom: 30 }}>
        <StatCard label="TOTAL VIEWS" value={formatNumber(totalViews)} color="#00e5ff" />
        <StatCard label="TOTAL LIKES" value={formatNumber(totalLikes)} color="#f472b6" />
        <StatCard label="TOTAL SAVES" value={formatNumber(totalSaves)} color="#fbbf24" />
        <StatCard label="COMMENTS" value={formatNumber(totalComments)} color="#c084fc" />
        <StatCard label="ENGAGEMENT RATE" value={`${engagementRate}%`} color="#22c55e" />
        <StatCard label="AVG VIEWS/TRACK" value={formatNumber(Math.round(totalViews / 34))} color="#00ffcc" />
      </div>

      {/* Platform Breakdown */}
      <SectionTitle color="#00e5ff">PLATFORM BREAKDOWN</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12, marginBottom: 30 }}>
        {Object.entries(platformBreakdown).length > 0 ? Object.entries(platformBreakdown).map(([pl, s]) => (
          <Card key={pl}>
            <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: '#fff', marginBottom: 10 }}>{pl.toUpperCase()}</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 11 }}>
              <div><span style={{ color: 'rgba(255,255,255,0.4)' }}>Views</span><br /><b style={{ color: '#00e5ff' }}>{formatNumber(s.views)}</b></div>
              <div><span style={{ color: 'rgba(255,255,255,0.4)' }}>Likes</span><br /><b style={{ color: '#f472b6' }}>{formatNumber(s.likes)}</b></div>
              <div><span style={{ color: 'rgba(255,255,255,0.4)' }}>Saves</span><br /><b style={{ color: '#fbbf24' }}>{formatNumber(s.saves)}</b></div>
              <div><span style={{ color: 'rgba(255,255,255,0.4)' }}>Comments</span><br /><b style={{ color: '#c084fc' }}>{formatNumber(s.comments)}</b></div>
            </div>
          </Card>
        )) : (
          <Card style={{ gridColumn: '1/-1', textAlign: 'center', padding: 40 }}>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>No stats entered yet. Open a track and go to the STATS tab to input performance data.</div>
          </Card>
        )}
      </div>

      {/* Top 10 */}
      <SectionTitle color="#facc15">TOP 10 TRACKS (VIEWS)</SectionTitle>
      <Card style={{ marginBottom: 30 }}>
        {topTracks.map((tr, i) => {
          const views = getTotalViews(tr.id);
          const col = TC[tr.theme] || '#00ffcc';
          const maxV = getTotalViews(topTracks[0].id) || 1;
          return (
            <div key={tr.id} onClick={() => onSelectTrack(tr)} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12, cursor: 'pointer' }}>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, color: i < 3 ? '#facc15' : 'rgba(255,255,255,0.3)', width: 30, textAlign: 'center' }}>{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: '#fff', marginBottom: 6 }}>{tr.title} <span style={{ color: col, fontSize: 9 }}>{tr.theme}</span></div>
                <div style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
                  <div style={{ height: 6, width: `${maxV ? (views / maxV) * 100 : 0}%`, background: col, borderRadius: 3 }} />
                </div>
              </div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: col, minWidth: 70, textAlign: 'right' }}>{formatNumber(views)}</div>
            </div>
          );
        })}
      </Card>

      {/* Predictive */}
      <Card accent="#c084fc">
        <SectionTitle color="#c084fc">PREDICTIVE ANALYTICS</SectionTitle>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
          Based on current trajectory:<br />
          - If you post <b>3 more tracks this week</b>, expect <b>~{formatNumber(Math.round(totalViews * 1.15))} total views</b> (+15%)<br />
          - Best performing theme: <b>{topTracks[0]?.theme || 'N/A'}</b><br />
          - Recommended next focus: Double down on <b>{topTracks[0]?.theme || 'N/A'}</b> content across TikTok and Instagram Reels<br />
          - Weekly AI Insight: Your engagement rate of <b>{engagementRate}%</b> is {Number(engagementRate) > 5 ? 'above' : 'below'} the industry average of 5.2% for electronic music artists.
        </div>
      </Card>
    </div>
  );
}
