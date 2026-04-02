import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { MOCK_ACCOUNTS } from '../data/constants';
import { Card, Btn, SectionTitle, Toggle, Badge, Avatar } from '../components/UI';

export default function Settings() {
  const { settings, setSettings, connectedAccounts, setConnectedAccounts, brandVoice, setBrandVoice } = useApp();
  const [apiKey, setApiKey] = useState('');
  const [voiceUpload, setVoiceUpload] = useState('');

  const accounts = connectedAccounts.length > 0 ? connectedAccounts : MOCK_ACCOUNTS;

  const toggleAccount = (id) => {
    const current = connectedAccounts.length > 0 ? connectedAccounts : [...MOCK_ACCOUNTS];
    setConnectedAccounts(current.map(a => a.id === id ? { ...a, connected: !a.connected } : a));
  };

  const updateSetting = (key, val) => setSettings(prev => ({ ...prev, [key]: val }));

  const platformColor = p => ({ tiktok: '#00f2fe', instagram: '#E4405F', facebook: '#1877F2', x: '#fff', linkedin: '#0A66C2', youtube: '#FF0000' }[p] || '#00ffcc');

  return (
    <div className="animate-fade">
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#00ffcc', letterSpacing: 3, margin: '0 0 4px' }}>SETTINGS</h2>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>Connected accounts, API keys, brand voice, preferences</div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 20 }}>
        {/* Connected Accounts */}
        <Card accent="#00ffcc">
          <SectionTitle color="#00ffcc">CONNECTED ACCOUNTS</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {accounts.map(a => (
              <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: 'rgba(0,0,0,0.3)', borderRadius: 6 }}>
                <Avatar name={a.name} color={platformColor(a.platform)} size={36} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 'bold', color: '#fff' }}>{a.name}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{a.platform} · {a.followers?.toLocaleString()} followers</div>
                </div>
                <Btn small accent={a.connected ? '#22c55e' : null} onClick={() => toggleAccount(a.id)}>
                  {a.connected ? 'CONNECTED' : 'CONNECT'}
                </Btn>
              </div>
            ))}
          </div>
          <Btn small style={{ marginTop: 12, width: '100%', textAlign: 'center' }}>+ ADD ACCOUNT (OAuth)</Btn>
        </Card>

        {/* API Configuration */}
        <Card accent="#facc15">
          <SectionTitle color="#facc15">API CONFIGURATION</SectionTitle>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>GEMINI API KEY</label>
            <div style={{ display: 'flex', gap: 8 }}>
              <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)} placeholder="Enter your Gemini API key..."
                style={{ flex: 1, background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }} />
              <Btn small accent="#facc15" onClick={() => { localStorage.setItem('gemini_api_key', apiKey); }}>SAVE</Btn>
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 6 }}>Required for live AI generation. Without it, the app uses mock/simulation data.</div>
          </div>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 16 }}>
            <SectionTitle color="#facc15">INTEGRATIONS</SectionTitle>
            <div style={{ display: 'grid', gap: 8 }}>
              {['Zapier', 'Make.com', 'HubSpot CRM', 'Google Analytics 4', 'Shopify', 'Canva', 'Slack', 'Discord'].map(name => (
                <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(0,0,0,0.3)', borderRadius: 4 }}>
                  <span style={{ fontSize: 12 }}>{name}</span>
                  <Badge color="#64748b">AVAILABLE</Badge>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Brand Voice */}
        <Card accent="#c084fc">
          <SectionTitle color="#c084fc">BRAND VOICE TRAINING</SectionTitle>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 12, lineHeight: 1.6 }}>
            Upload past posts, style guides, or PDFs to train the AI on your brand voice. The AI will learn your tone and never deviate.
          </div>
          <textarea value={voiceUpload} onChange={e => setVoiceUpload(e.target.value)} rows={4}
            placeholder="Paste 10+ past posts, style notes, or brand guidelines here..."
            style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(192,132,252,0.3)', color: '#fff', padding: 12, borderRadius: 6, fontFamily: "'Space Mono',monospace", fontSize: 12, resize: 'vertical', marginBottom: 12 }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <Btn small accent="#c084fc" onClick={() => setBrandVoice(voiceUpload)}>TRAIN AI</Btn>
            <Btn small>UPLOAD PDF</Btn>
          </div>
          {brandVoice && <Badge color="#22c55e" style={{ marginTop: 12 }}>Brand voice trained</Badge>}
        </Card>

        {/* Preferences */}
        <Card>
          <SectionTitle color="#00ffcc">PREFERENCES</SectionTitle>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Toggle checked={settings.darkMode} onChange={v => updateSetting('darkMode', v)} label="Dark Mode (always on)" color="#00ffcc" />
            <Toggle checked={settings.notifications} onChange={v => updateSetting('notifications', v)} label="Push Notifications" />
            <Toggle checked={settings.autoPublish} onChange={v => updateSetting('autoPublish', v)} label="Auto-Publish Scheduled Posts" color="#22c55e" />
            <Toggle checked={settings.gdprCompliance} onChange={v => updateSetting('gdprCompliance', v)} label="GDPR Compliance Mode" color="#facc15" />
            <Toggle checked={settings.accessibilityCheck} onChange={v => updateSetting('accessibilityCheck', v)} label="Accessibility Check (alt text, captions)" color="#00e5ff" />

            <div>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>DEFAULT LANGUAGE</label>
              <select value={settings.language} onChange={e => updateSetting('language', e.target.value)}
                style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }}>
                <option value="fr">Francais</option>
                <option value="en">English</option>
              </select>
            </div>
            <div>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>TIMEZONE</label>
              <select value={settings.timezone} onChange={e => updateSetting('timezone', e.target.value)}
                style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }}>
                <option value="Europe/London">Europe/London (GMT)</option>
                <option value="Europe/Paris">Europe/Paris (CET)</option>
                <option value="America/New_York">America/New_York (EST)</option>
                <option value="America/Los_Angeles">America/Los_Angeles (PST)</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Data & Export */}
        <Card accent="#ef4444">
          <SectionTitle color="#ef4444">DATA & PORTABILITY</SectionTitle>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 16, lineHeight: 1.6 }}>
            Your data is never locked in. Export everything at any time.
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Btn small>EXPORT ALL DATA (JSON)</Btn>
            <Btn small>EXPORT POSTS (CSV)</Btn>
            <Btn small>EXPORT ANALYTICS (PDF)</Btn>
            <Btn small style={{ color: '#ff4444', borderColor: 'rgba(255,68,68,0.3)' }}>CLEAR ALL LOCAL DATA</Btn>
          </div>
        </Card>
      </div>
    </div>
  );
}
