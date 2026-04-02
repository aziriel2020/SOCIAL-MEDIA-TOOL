import React, { useMemo } from 'react';
import { useApp } from '../contexts/AppContext';
import { TRACKS } from '../data/tracks';
import { TC, ARCS } from '../data/constants';
import { Card, StatCard, ProgressBar, Btn, SectionTitle } from '../components/UI';
import { hex2rgb, formatNumber, downloadFile } from '../utils/helpers';

export default function Dashboard({ onNavigate, onSelectTrack }) {
  const { statuses, stats, posts, getTotalViews, postedCount, readyCount, draftCount, totalViews, connectedAccounts } = useApp();

  const topTracks = useMemo(() =>
    [...TRACKS].sort((a, b) => getTotalViews(b.id) - getTotalViews(a.id)).slice(0, 5),
    [stats, getTotalViews]
  );

  const totalLikes = TRACKS.reduce((a, t) => a + Object.values(stats[t.id] || {}).reduce((b, pl) => b + (pl.likes || 0), 0), 0);
  const totalSaves = TRACKS.reduce((a, t) => a + Object.values(stats[t.id] || {}).reduce((b, pl) => b + (pl.saves || 0), 0), 0);
  const genPosts = Object.keys(posts).length;
  const GOAL_VIEWS = 500000;
  const progressPct = Math.min(100, (totalViews / GOAL_VIEWS) * 100);

  const exportAll = () => {
    const lines = [];
    TRACKS.forEach(t => {
      lines.push(`\n${"=".repeat(50)}\nTRACK #${t.num} — ${t.title}\nDate: ${t.scheduledDate}\n`);
      const tp = posts[t.id]; if (!tp) return;
      Object.entries(tp).forEach(([pl, langs]) => {
        Object.entries(langs).forEach(([lg, p]) => {
          lines.push(`[${pl.toUpperCase()}/${lg.toUpperCase()}]\nHOOK: ${p.hookA || ""}\nBODY:\n${p.body || ""}\nCTA: ${p.cta || ""}\nHASHTAGS: ${p.hashtags || ""}\n`);
        });
      });
    });
    downloadFile(lines.join("\n"), "JCAY_GRAVITY_AND_GLASS_Export.txt");
  };

  const upcomingTracks = TRACKS.filter(t => {
    const d = new Date(t.scheduledDate);
    const now = new Date();
    return d >= now && (!statuses[t.id] || statuses[t.id] !== 'posted');
  }).slice(0, 5);

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 30, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 38, color: '#00ffcc', letterSpacing: 4, margin: 0, textShadow: '0 0 30px rgba(0,255,204,0.3)' }}>
            GRAVITY AND GLASS
          </h1>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4, letterSpacing: 1 }}>
            JCAY — Social Content Command Center — 34 Tracks — Apr-Jun 2026
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Btn small onClick={exportAll}>EXPORT ALL</Btn>
          <Btn small onClick={() => {
            let ics = "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//JCAY//GRAVITY AND GLASS//EN\n";
            TRACKS.forEach(t => {
              if (!t.scheduledDate) return;
              const [y, m, d] = t.scheduledDate.split("-");
              ics += `BEGIN:VEVENT\nDTSTART;VALUE=DATE:${y}${m}${d}\nSUMMARY:JCAY - #${t.num} ${t.title}\nDESCRIPTION:${t.theme}\nEND:VEVENT\n`;
            });
            ics += "END:VCALENDAR";
            downloadFile(ics, "JCAY_Schedule.ics", "text/calendar");
          }}>EXPORT .ICS</Btn>
        </div>
      </div>

      <Card accent="#00ffcc" style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, alignItems: 'flex-end' }}>
          <SectionTitle color="#00ffcc">GLOBAL VIEWS GOAL</SectionTitle>
          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 12, color: '#fff' }}>
            {formatNumber(totalViews)} / {formatNumber(GOAL_VIEWS)} ({progressPct.toFixed(1)}%)
          </div>
        </div>
        <ProgressBar value={totalViews} max={GOAL_VIEWS} color="#00ffcc" height={12} />
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12, marginBottom: 30 }}>
        <StatCard label="TOTAL VIEWS" value={formatNumber(totalViews)} color="#00e5ff" />
        <StatCard label="TOTAL LIKES" value={formatNumber(totalLikes)} color="#f472b6" />
        <StatCard label="TOTAL SAVES" value={formatNumber(totalSaves)} color="#fbbf24" />
        <StatCard label="POSTED" value={postedCount} color="#22c55e" />
        <StatCard label="READY" value={readyCount} color="#facc15" />
        <StatCard label="AI GENERATED" value={genPosts} color="#c084fc" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 20 }}>
        <Card accent="#00ffcc">
          <SectionTitle color="#00ffcc" flexRight={<Btn small onClick={() => onNavigate('calendar')}>View Calendar</Btn>}>
            UPCOMING RELEASES
          </SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {upcomingTracks.map(tr => {
              const col = TC[tr.theme] || '#00ffcc';
              return (
                <div key={tr.id} onClick={() => onSelectTrack(tr)} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px',
                  background: 'rgba(0,0,0,0.3)', borderRadius: 6, cursor: 'pointer', borderLeft: `3px solid ${col}`,
                }}>
                  <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: 'rgba(255,255,255,0.4)', width: 30 }}>#{tr.num}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 'bold', color: '#fff' }}>{tr.title}</div>
                    <div style={{ fontSize: 10, color: col }}>{tr.theme}</div>
                  </div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{tr.scheduledDate}</div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card accent="#facc15">
          <SectionTitle color="#facc15" flexRight={<Btn small onClick={() => onNavigate('analytics')}>Full Analytics</Btn>}>
            TOP TRACKS BY VIEWS
          </SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {topTracks.map((tr, i) => {
              const views = getTotalViews(tr.id);
              const col = TC[tr.theme] || '#00ffcc';
              const maxV = getTotalViews(topTracks[0].id) || 1;
              return (
                <div key={tr.id} onClick={() => onSelectTrack(tr)} style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: i < 3 ? '#facc15' : 'rgba(255,255,255,0.2)', width: 28, textAlign: 'center' }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, color: '#fff', marginBottom: 4 }}>{tr.title}</div>
                    <div style={{ height: 4, background: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                      <div style={{ height: 4, width: `${maxV ? (views / maxV) * 100 : 0}%`, background: col, borderRadius: 2 }} />
                    </div>
                  </div>
                  <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: col, minWidth: 50, textAlign: 'right' }}>{formatNumber(views)}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <div style={{ marginTop: 24 }}>
        <SectionTitle color="#c084fc">NARRATIVE ARCS</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
          {ARCS.map(arc => {
            const arcTracks = TRACKS.filter(t => arc.tracks.includes(t.id));
            const posted = arcTracks.filter(t => statuses[t.id] === 'posted').length;
            return (
              <Card key={arc.id} accent={arc.color} onClick={() => onNavigate('arcs')}>
                <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 16, color: arc.color, marginBottom: 4 }}>{arc.name}</div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', marginBottom: 8 }}>{arc.period}</div>
                <ProgressBar value={posted} max={arcTracks.length} color={arc.color} label={`${posted}/${arcTracks.length} posted`} />
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
