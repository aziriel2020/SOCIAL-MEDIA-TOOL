import React, { useState } from 'react';
import { TRACKS } from '../data/tracks';
import { TC } from '../data/constants';
import { Card, Btn, SectionTitle, SearchInput, Badge } from '../components/UI';
import { hex2rgb } from '../utils/helpers';

export default function ContentEngine({ onSelectTrack }) {
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState('tracks');

  const filtered = search
    ? TRACKS.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) || t.theme.toLowerCase().includes(search.toLowerCase()))
    : TRACKS;

  return (
    <div className="animate-fade">
      <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#c084fc', letterSpacing: 3, margin: '0 0 4px' }}>AI CONTENT ENGINE</h2>
      <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 24 }}>
        Grok-powered content creation — Posts, Scripts, Visuals, DSP copy, Fan replies
      </div>

      {/* Mode Toggle */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <Btn small accent={mode === 'tracks' ? '#c084fc' : null} onClick={() => setMode('tracks')}>BY TRACK</Btn>
        <Btn small accent={mode === 'repurpose' ? '#c084fc' : null} onClick={() => setMode('repurpose')}>REPURPOSE</Btn>
        <Btn small accent={mode === 'freeform' ? '#c084fc' : null} onClick={() => setMode('freeform')}>FREEFORM AI</Btn>
      </div>

      {mode === 'tracks' && (
        <>
          <div style={{ marginBottom: 16 }}>
            <SearchInput value={search} onChange={setSearch} placeholder="Search a track to generate content for..." />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 10 }}>
            {filtered.map(tr => {
              const col = TC[tr.theme] || '#00ffcc';
              return (
                <Card key={tr.id} accent={col} onClick={() => onSelectTrack(tr)} style={{ cursor: 'pointer' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: '#fff' }}>{tr.title}</span>
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>#{tr.num}</span>
                  </div>
                  <div style={{ fontSize: 10, color: col, marginBottom: 6 }}>{tr.theme}</div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {['Posts', 'Trends', 'Script', 'Visuals', 'DSP', 'Replies'].map(label => (
                      <Badge key={label} color={col} style={{ fontSize: 8 }}>{label}</Badge>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {mode === 'repurpose' && (
        <Card accent="#c084fc">
          <SectionTitle color="#c084fc">ONE-CLICK REPURPOSING</SectionTitle>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: 16 }}>
            Paste a blog URL, YouTube video link, or podcast episode and let AI create 15+ platform-optimized versions:
            shorts, carousels, quote cards, polls, Stories, threads, and more.
          </div>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            <input placeholder="Paste URL (blog, YouTube, podcast)..."
              style={{ flex: 1, background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(192,132,252,0.3)', color: '#fff', padding: 12, borderRadius: 6, fontSize: 12 }} />
            <Btn accent="#c084fc">REPURPOSE</Btn>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 8 }}>
            {['TikTok Short', 'IG Carousel', 'X Thread', 'LinkedIn Post', 'Quote Card', 'YouTube Short', 'IG Story', 'Poll', 'Infographic', 'Blog Summary', 'Newsletter Snippet', 'Pinterest Pin', 'Facebook Story', 'Threads Post', 'Podcast Clip'].map(fmt => (
              <div key={fmt} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(192,132,252,0.15)', padding: '8px 12px', borderRadius: 4, fontSize: 10, color: 'rgba(255,255,255,0.6)', textAlign: 'center' }}>
                {fmt}
              </div>
            ))}
          </div>
        </Card>
      )}

      {mode === 'freeform' && (
        <Card accent="#c084fc">
          <SectionTitle color="#c084fc">FREEFORM AI COMPOSER</SectionTitle>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>
            Chat with the AI to generate any social content. Describe what you want.
          </div>
          <textarea rows={4} placeholder="e.g. Write a TikTok caption about the feeling of being alone in a penthouse, deep house vibes, UK slang..."
            style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(192,132,252,0.3)', color: '#fff', padding: 12, borderRadius: 6, fontFamily: "'Space Mono',monospace", fontSize: 12, resize: 'vertical', marginBottom: 12 }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <Btn accent="#c084fc">GENERATE</Btn>
            <Btn>GENERATE WITH SEARCH</Btn>
          </div>

          {/* Features */}
          <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 10 }}>
            {[
              { title: 'Virality Score', desc: 'AI predicts engagement (0-100) based on trends' },
              { title: 'Smart Variations', desc: 'Generate 5-10 caption alternatives + A/B tests' },
              { title: 'Hashtag Engine', desc: 'Auto-trending hashtags + emoji suggestions' },
              { title: 'Risk Scanner', desc: 'AI flags controversies or brand misalignment' },
              { title: 'Image Gen', desc: 'Built-in Grok Imagine + Canva integration' },
              { title: 'Audio Match', desc: 'Trending audio suggestions for Reels/TikTok' },
            ].map((f, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', padding: 12, borderRadius: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 'bold', color: '#c084fc', marginBottom: 4 }}>{f.title}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
