import React from 'react';
import { Card, SectionTitle, Btn } from '../components/UI';
import { MOCK_COMPETITORS, MOCK_MENTIONS } from '../data/constants';
import { downloadFile } from '../utils/helpers';

export default function Intelligence() {
  const exportReport = () => {
    const report = `=== BRANDWATCH INTELLIGENCE REPORT ===\nBrand: JCAY - GRAVITY AND GLASS\nDate: 2026\n\nOverall Sentiment: 82% Positive | 12% Neutral | 6% Negative\nAudience: 68% Male | Top City: London | Core Age: 18-24 (65%)\n\nTop Influencers:\n- DJ Mag (1.5M Reach, 95% Match)\n- UKF Drum & Bass (2.1M Reach, 98% Match)\n- @rave.aesthetic (850k Reach, 90% Match)\n`;
    downloadFile(report, "JCAY_Brandwatch_Report.txt");
  };

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#facc15', letterSpacing: 2, margin: 0 }}>BRAND INTELLIGENCE</h2>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>Brandwatch-inspired data for 2026</div>
        </div>
        <Btn small accent="#facc15" onClick={exportReport}>EXPORT REPORT</Btn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20, marginBottom: 24 }}>
        {/* Sentiment */}
        <Card accent="#facc15">
          <SectionTitle color="#facc15">SENTIMENT & DEMOGRAPHICS</SectionTitle>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>
              <span>Positive (82%)</span><span>Neutral (12%)</span><span>Negative (6%)</span>
            </div>
            <div style={{ display: 'flex', height: 8, borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ width: '82%', background: '#22c55e' }} />
              <div style={{ width: '12%', background: 'rgba(255,255,255,0.3)' }} />
              <div style={{ width: '6%', background: '#ef4444' }} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12 }}>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 6 }}>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, display: 'block', marginBottom: 4 }}>GENDER SPLIT</span>
              68% Male<br />32% Female
            </div>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 6 }}>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, display: 'block', marginBottom: 4 }}>TOP CITIES</span>
              1. London<br />2. Bristol<br />3. Paris
            </div>
          </div>
          <div style={{ marginTop: 12, background: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 6 }}>
            <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 10, display: 'block', marginBottom: 4 }}>AGE BREAKDOWN</span>
            <div style={{ display: 'flex', gap: 8, fontSize: 11 }}>
              <span>18-24: <b style={{ color: '#facc15' }}>65%</b></span>
              <span>25-34: <b>22%</b></span>
              <span>35-44: <b>8%</b></span>
              <span>45+: <b>5%</b></span>
            </div>
          </div>
        </Card>

        {/* Influencer Radar */}
        <Card accent="#00e5ff">
          <SectionTitle color="#00e5ff">INFLUENCER RADAR</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { name: "UKF Drum & Bass", plat: "YouTube", reach: "2.1M", match: "98%" },
              { name: "DJ Mag", plat: "Instagram", reach: "1.5M", match: "95%" },
              { name: "@rave.aesthetic", plat: "TikTok", reach: "850k", match: "90%" },
              { name: "Mixmag", plat: "Instagram", reach: "1.2M", match: "88%" },
              { name: "@dnb.culture", plat: "TikTok", reach: "420k", match: "85%" },
            ].map((inf, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.3)', padding: '10px 14px', borderRadius: 6 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 'bold', color: '#fff' }}>{inf.name}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{inf.plat} · {inf.reach} Reach</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, color: '#00e5ff', fontWeight: 'bold' }}>{inf.match}</div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>Match</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Competitor Tracking */}
      <Card accent="#f472b6" style={{ marginBottom: 20 }}>
        <SectionTitle color="#f472b6">COMPETITOR BENCHMARKING</SectionTitle>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                {['Artist', 'Followers', 'Engagement', 'Trend', 'Recent Post'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '8px 12px', color: 'rgba(255,255,255,0.4)', fontSize: 10, fontWeight: 'normal' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_COMPETITORS.map((c, i) => (
                <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 'bold' }}>{c.name}</td>
                  <td style={{ padding: '10px 12px' }}>{c.followers}</td>
                  <td style={{ padding: '10px 12px', color: '#22c55e' }}>{c.engagement}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ color: c.trend === 'up' ? '#22c55e' : c.trend === 'down' ? '#ef4444' : '#fbbf24' }}>
                      {c.trend === 'up' ? '↑' : c.trend === 'down' ? '↓' : '→'} {c.trend}
                    </span>
                  </td>
                  <td style={{ padding: '10px 12px', fontSize: 10, color: 'rgba(255,255,255,0.6)', maxWidth: 200 }}>{c.recentPost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Real-Time Mentions */}
      <Card accent="#c084fc">
        <SectionTitle color="#c084fc">REAL-TIME MENTIONS (LIVE FEED)</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 300, overflowY: 'auto' }}>
          {[
            { u: "@dnb_head", p: "X", text: "Need the new @jcay track yesterday. The snippet is stuck in my head." },
            { u: "ukrave_culture", p: "TikTok", text: "Bro that JCAY drop at 0:45 is illegal" },
            { u: "midnight.aesthetics", p: "Instagram", text: "Aesthetic is unmatched." },
            { u: "@sarah_tunes", p: "X", text: "JCAY really capturing that 3am drive feeling perfectly." },
            { u: "house_daily", p: "TikTok", text: "Don't scroll. This ID by JCAY is everything." }
          ].map((m, i) => (
            <div key={i} style={{ borderLeft: `3px solid ${m.p === "X" ? "#fff" : m.p === "TikTok" ? "#00f2fe" : "#f472b6"}`, background: "rgba(255,255,255,0.02)", padding: 12, borderRadius: "0 6px 6px 0" }}>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginBottom: 4 }}>{m.u} on {m.p}</div>
              <div style={{ fontSize: 12, color: "#fff" }}>{m.text}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
