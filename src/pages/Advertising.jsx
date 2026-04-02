import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Card, Btn, SectionTitle, Badge, StatCard, EmptyState } from '../components/UI';
import { generateId, formatNumber } from '../utils/helpers';

export default function Advertising() {
  const { adCampaigns, setAdCampaigns } = useApp();
  const [showCreate, setShowCreate] = useState(false);
  const [draft, setDraft] = useState({ name: '', platform: 'meta', budget: '', objective: 'awareness', status: 'draft' });

  const mockCampaigns = adCampaigns.length > 0 ? adCampaigns : [
    { id: 'demo1', name: 'THE LONGER TABLE - Launch', platform: 'meta', budget: 500, objective: 'awareness', status: 'active', spent: 342, impressions: 125000, clicks: 3400, ctr: '2.72%', conversions: 89 },
    { id: 'demo2', name: 'GRAVITY AND GLASS - Pre-save', platform: 'tiktok', budget: 300, objective: 'conversions', status: 'active', spent: 198, impressions: 89000, clicks: 5200, ctr: '5.84%', conversions: 234 },
    { id: 'demo3', name: 'HONEST GLASS - Retargeting', platform: 'meta', budget: 200, objective: 'engagement', status: 'paused', spent: 87, impressions: 34000, clicks: 890, ctr: '2.62%', conversions: 12 },
  ];

  const totalSpent = mockCampaigns.reduce((a, c) => a + (c.spent || 0), 0);
  const totalImpressions = mockCampaigns.reduce((a, c) => a + (c.impressions || 0), 0);
  const totalClicks = mockCampaigns.reduce((a, c) => a + (c.clicks || 0), 0);
  const totalConversions = mockCampaigns.reduce((a, c) => a + (c.conversions || 0), 0);

  const createCampaign = () => {
    if (!draft.name || !draft.budget) return;
    setAdCampaigns(prev => [...prev, { id: generateId(), ...draft, budget: Number(draft.budget), spent: 0, impressions: 0, clicks: 0, ctr: '0%', conversions: 0 }]);
    setDraft({ name: '', platform: 'meta', budget: '', objective: 'awareness', status: 'draft' });
    setShowCreate(false);
  };

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#ff7c20', letterSpacing: 3, margin: 0 }}>ADVERTISING & PAID SOCIAL</h2>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>Create, manage, and track ad campaigns across all platforms</div>
        </div>
        <Btn accent="#ff7c20" onClick={() => setShowCreate(!showCreate)}>{showCreate ? 'CANCEL' : '+ NEW CAMPAIGN'}</Btn>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12, marginBottom: 24 }}>
        <StatCard label="TOTAL SPENT" value={`$${formatNumber(totalSpent)}`} color="#ff7c20" />
        <StatCard label="IMPRESSIONS" value={formatNumber(totalImpressions)} color="#00e5ff" />
        <StatCard label="CLICKS" value={formatNumber(totalClicks)} color="#f472b6" />
        <StatCard label="CONVERSIONS" value={formatNumber(totalConversions)} color="#22c55e" />
        <StatCard label="AVG CTR" value={totalImpressions > 0 ? `${((totalClicks / totalImpressions) * 100).toFixed(2)}%` : '0%'} color="#facc15" />
        <StatCard label="COST/CONVERSION" value={totalConversions > 0 ? `$${(totalSpent / totalConversions).toFixed(2)}` : '$0'} color="#c084fc" />
      </div>

      {/* Create Campaign */}
      {showCreate && (
        <Card accent="#ff7c20" style={{ marginBottom: 20 }}>
          <SectionTitle color="#ff7c20">CREATE AD CAMPAIGN</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <div>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>CAMPAIGN NAME</label>
              <input value={draft.name} onChange={e => setDraft(d => ({ ...d, name: e.target.value }))} placeholder="e.g. THE LONGER TABLE - TikTok Push"
                style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }} />
            </div>
            <div>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>PLATFORM</label>
              <select value={draft.platform} onChange={e => setDraft(d => ({ ...d, platform: e.target.value }))}
                style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }}>
                <option value="meta">Meta (Facebook/Instagram)</option>
                <option value="tiktok">TikTok Ads</option>
                <option value="google">Google Ads</option>
                <option value="linkedin">LinkedIn Ads</option>
                <option value="x">X (Twitter) Ads</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>BUDGET ($)</label>
              <input type="number" value={draft.budget} onChange={e => setDraft(d => ({ ...d, budget: e.target.value }))} placeholder="500"
                style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }} />
            </div>
            <div>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>OBJECTIVE</label>
              <select value={draft.objective} onChange={e => setDraft(d => ({ ...d, objective: e.target.value }))}
                style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }}>
                <option value="awareness">Brand Awareness</option>
                <option value="engagement">Engagement</option>
                <option value="conversions">Conversions / Pre-saves</option>
                <option value="traffic">Website Traffic</option>
              </select>
            </div>
          </div>
          <Btn accent="#ff7c20" onClick={createCampaign}>CREATE CAMPAIGN</Btn>
        </Card>
      )}

      {/* Campaigns List */}
      <SectionTitle color="#ff7c20">CAMPAIGNS ({mockCampaigns.length})</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {mockCampaigns.map(c => (
          <Card key={c.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 'bold', color: '#fff' }}>{c.name}</span>
                <Badge color={c.status === 'active' ? '#22c55e' : c.status === 'paused' ? '#fbbf24' : '#64748b'}>{c.status.toUpperCase()}</Badge>
                <Badge color="#00e5ff" style={{ fontSize: 8 }}>{c.platform.toUpperCase()}</Badge>
              </div>
              <div style={{ display: 'flex', gap: 20, fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>
                <span>Budget: <b>${c.budget}</b></span>
                <span>Spent: <b style={{ color: '#ff7c20' }}>${c.spent}</b></span>
                <span>Impressions: <b>{formatNumber(c.impressions)}</b></span>
                <span>Clicks: <b>{formatNumber(c.clicks)}</b></span>
                <span>CTR: <b style={{ color: '#22c55e' }}>{c.ctr}</b></span>
                <span>Conversions: <b style={{ color: '#facc15' }}>{c.conversions}</b></span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <Btn small>{c.status === 'active' ? 'PAUSE' : 'ACTIVATE'}</Btn>
              <Btn small>BOOST</Btn>
            </div>
          </Card>
        ))}
      </div>

      {/* Audience Builder */}
      <Card accent="#c084fc" style={{ marginTop: 24 }}>
        <SectionTitle color="#c084fc">AUDIENCE BUILDER</SectionTitle>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
          Build custom audiences from your social insights and engagement data.<br />
          <b>Suggested audiences for JCAY:</b><br />
          - UK Males 18-24, interested in DnB / Electronic Music<br />
          - Engaged followers who saved or shared content in the last 30 days<br />
          - Lookalike audience based on top 1% engaged followers<br />
          <i style={{ color: 'rgba(255,255,255,0.4)' }}>Connect your ad accounts in Settings to enable audience syncing.</i>
        </div>
      </Card>
    </div>
  );
}
