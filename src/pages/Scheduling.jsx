import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { TRACKS } from '../data/tracks';
import { TC, PLATFORMS } from '../data/constants';
import { Card, Btn, SectionTitle, Badge, EmptyState } from '../components/UI';
import { hex2rgb, generateId } from '../utils/helpers';

export default function Scheduling() {
  const { scheduledPosts, setScheduledPosts, statuses, posts } = useApp();
  const [showComposer, setShowComposer] = useState(false);
  const [draft, setDraft] = useState({ trackId: '', platform: 'tiktok', content: '', scheduledTime: '', autoFirstComment: '' });

  const addToQueue = () => {
    if (!draft.content || !draft.scheduledTime) return;
    const track = TRACKS.find(t => t.id === Number(draft.trackId));
    setScheduledPosts(prev => [...prev, {
      id: generateId(), ...draft, trackTitle: track?.title || 'Custom Post',
      status: 'scheduled', createdAt: new Date().toISOString(),
    }]);
    setDraft({ trackId: '', platform: 'tiktok', content: '', scheduledTime: '', autoFirstComment: '' });
    setShowComposer(false);
  };

  const removeFromQueue = (id) => {
    setScheduledPosts(prev => prev.filter(p => p.id !== id));
  };

  const sorted = [...scheduledPosts].sort((a, b) => new Date(a.scheduledTime) - new Date(b.scheduledTime));

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#22c55e', letterSpacing: 3, margin: 0 }}>SCHEDULING & PUBLISHING</h2>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>Smart queue, bulk upload, optimal posting times, auto-publish</div>
        </div>
        <Btn accent="#22c55e" onClick={() => setShowComposer(!showComposer)}>{showComposer ? 'CANCEL' : '+ NEW SCHEDULED POST'}</Btn>
      </div>

      {/* Optimal Times Card */}
      <Card accent="#facc15" style={{ marginBottom: 20 }}>
        <SectionTitle color="#facc15">AI-PREDICTED OPTIMAL POSTING TIMES</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 10 }}>
          {[
            { p: 'TikTok', time: 'Tue/Thu 7-9PM', color: '#00f2fe' },
            { p: 'Instagram', time: 'Mon/Wed 12-2PM', color: '#E4405F' },
            { p: 'X', time: 'Daily 8-10AM', color: '#fff' },
            { p: 'Facebook', time: 'Sun 10AM-12PM', color: '#1877F2' },
            { p: 'LinkedIn', time: 'Tue/Wed 9-11AM', color: '#0A66C2' },
          ].map(item => (
            <div key={item.p} style={{ background: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 6, textAlign: 'center', borderTop: `2px solid ${item.color}` }}>
              <div style={{ fontSize: 11, fontWeight: 'bold', color: item.color, marginBottom: 4 }}>{item.p}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.6)' }}>{item.time}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Composer */}
      {showComposer && (
        <Card accent="#22c55e" style={{ marginBottom: 20 }}>
          <SectionTitle color="#22c55e">COMPOSE & SCHEDULE</SectionTitle>
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>TRACK (optional)</label>
                <select value={draft.trackId} onChange={e => setDraft(d => ({ ...d, trackId: e.target.value }))}
                  style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }}>
                  <option value="">Custom Post</option>
                  {TRACKS.map(t => <option key={t.id} value={t.id}>#{t.num} {t.title}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>PLATFORM</label>
                <select value={draft.platform} onChange={e => setDraft(d => ({ ...d, platform: e.target.value }))}
                  style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }}>
                  {PLATFORMS.map(p => <option key={p} value={p}>{p.toUpperCase()}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>SCHEDULED DATE/TIME</label>
              <input type="datetime-local" value={draft.scheduledTime} onChange={e => setDraft(d => ({ ...d, scheduledTime: e.target.value }))}
                style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }} />
            </div>
            <div>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>CONTENT</label>
              <textarea value={draft.content} onChange={e => setDraft(d => ({ ...d, content: e.target.value }))} rows={4}
                placeholder="Write your post content or paste from AI generator..."
                style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 12, borderRadius: 6, fontFamily: "'Space Mono',monospace", fontSize: 12, resize: 'vertical' }} />
            </div>
            <div>
              <label style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 4 }}>AUTO FIRST COMMENT (optional)</label>
              <input type="text" value={draft.autoFirstComment} onChange={e => setDraft(d => ({ ...d, autoFirstComment: e.target.value }))}
                placeholder="e.g. Link in bio for the full track..."
                style={{ width: '100%', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn accent="#22c55e" onClick={addToQueue}>ADD TO QUEUE</Btn>
              <Btn onClick={() => setShowComposer(false)}>CANCEL</Btn>
            </div>
          </div>
        </Card>
      )}

      {/* Queue */}
      <SectionTitle color="#22c55e">SCHEDULED QUEUE ({sorted.length})</SectionTitle>
      {sorted.length === 0 ? (
        <EmptyState icon="S" title="No Scheduled Posts" description="Create your first scheduled post to start building your queue." action="+ NEW POST" onAction={() => setShowComposer(true)} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {sorted.map(post => (
            <Card key={post.id} style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ minWidth: 70 }}>
                <Badge color={({ tiktok: '#00f2fe', instagram: '#E4405F', facebook: '#1877F2', x: '#fff', linkedin: '#0A66C2' })[post.platform] || '#00ffcc'}>
                  {post.platform.toUpperCase()}
                </Badge>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 'bold', color: '#fff', marginBottom: 4 }}>{post.trackTitle}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{post.content}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: 11, color: '#facc15', marginBottom: 2 }}>{new Date(post.scheduledTime).toLocaleString()}</div>
                <Badge color="#22c55e" style={{ fontSize: 8 }}>SCHEDULED</Badge>
              </div>
              <Btn small style={{ color: '#ff4444', borderColor: 'rgba(255,68,68,0.3)' }} onClick={() => removeFromQueue(post.id)}>X</Btn>
            </Card>
          ))}
        </div>
      )}

      {/* Evergreen Recycling */}
      <Card accent="#c084fc" style={{ marginTop: 24 }}>
        <SectionTitle color="#c084fc">EVERGREEN CONTENT RECYCLING</SectionTitle>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
          Enable automatic reposting of top-performing content. Posts are randomized from buckets and re-scheduled at optimal times.<br /><br />
          <b>Buckets available:</b> Top Performers | Motivational | Behind-the-scenes | Fan Engagement<br />
          <i style={{ color: 'rgba(255,255,255,0.4)' }}>Feature activation: Connect your accounts in Settings to enable auto-recycling.</i>
        </div>
      </Card>
    </div>
  );
}
