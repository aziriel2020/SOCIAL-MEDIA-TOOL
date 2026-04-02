import React, { useState, useMemo } from 'react';
import { useApp } from '../contexts/AppContext';
import { MOCK_INBOX } from '../data/constants';
import { Card, Btn, SectionTitle, SearchInput, Badge, Avatar } from '../components/UI';

export default function Inbox() {
  const { inboxMessages, setInboxMessages } = useApp();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [replyText, setReplyText] = useState('');

  const messages = inboxMessages.length > 0 ? inboxMessages : MOCK_INBOX;

  const filtered = useMemo(() => {
    let list = messages;
    if (filter !== 'all') list = list.filter(m => filter === 'unread' ? !m.read : m.platform === filter);
    if (search) {
      const s = search.toLowerCase();
      list = list.filter(m => m.text.toLowerCase().includes(s) || m.user.toLowerCase().includes(s));
    }
    return list;
  }, [messages, filter, search]);

  const unreadCount = messages.filter(m => !m.read).length;
  const sentimentCounts = { positive: messages.filter(m => m.sentiment === 'positive').length, negative: messages.filter(m => m.sentiment === 'negative').length, neutral: messages.filter(m => m.sentiment === 'neutral').length };

  const markRead = (id) => {
    if (inboxMessages.length === 0) {
      setInboxMessages(MOCK_INBOX.map(m => m.id === id ? { ...m, read: true } : m));
    } else {
      setInboxMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
    }
  };

  const platformColor = p => ({ tiktok: '#00f2fe', instagram: '#E4405F', facebook: '#1877F2', x: '#fff' }[p] || '#00ffcc');

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#00ffcc', letterSpacing: 3, margin: 0 }}>UNIFIED INBOX</h2>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>All DMs, comments, mentions across every platform — {unreadCount} unread</div>
        </div>
        <Btn small accent="#00ffcc" onClick={() => {
          if (inboxMessages.length === 0) setInboxMessages(MOCK_INBOX.map(m => ({ ...m, read: true })));
          else setInboxMessages(prev => prev.map(m => ({ ...m, read: true })));
        }}>MARK ALL READ</Btn>
      </div>

      {/* Sentiment Overview */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
        <Card style={{ flex: 1, textAlign: 'center' }}><div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>POSITIVE</div><div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: '#22c55e' }}>{sentimentCounts.positive}</div></Card>
        <Card style={{ flex: 1, textAlign: 'center' }}><div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>NEUTRAL</div><div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: '#fbbf24' }}>{sentimentCounts.neutral}</div></Card>
        <Card style={{ flex: 1, textAlign: 'center' }}><div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>NEGATIVE</div><div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: '#ef4444' }}>{sentimentCounts.negative}</div></Card>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        {[['all', 'All'], ['unread', `Unread (${unreadCount})`], ['tiktok', 'TikTok'], ['instagram', 'Instagram'], ['facebook', 'Facebook'], ['x', 'X']].map(([k, l]) => (
          <Btn key={k} small accent={filter === k ? '#00ffcc' : null} onClick={() => setFilter(k)}>{l}</Btn>
        ))}
        <div style={{ flex: 1, minWidth: 200 }}><SearchInput value={search} onChange={setSearch} placeholder="Search messages..." /></div>
      </div>

      {/* Message List */}
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {filtered.map(m => (
            <div key={m.id} onClick={() => { setSelected(m); markRead(m.id); }}
              style={{
                display: 'flex', gap: 12, padding: '12px 16px', borderRadius: 6, cursor: 'pointer',
                background: selected?.id === m.id ? 'rgba(0,255,204,0.08)' : !m.read ? 'rgba(255,255,255,0.04)' : 'transparent',
                borderLeft: `3px solid ${platformColor(m.platform)}`,
                transition: 'all 0.15s',
              }}>
              <Avatar name={m.user} color={platformColor(m.platform)} size={36} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <div style={{ fontSize: 12, fontWeight: !m.read ? 'bold' : 'normal', color: '#fff' }}>{m.user}</div>
                  <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.3)' }}>{m.time}</div>
                </div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.text}</div>
                <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                  <Badge color={platformColor(m.platform)} style={{ fontSize: 8 }}>{m.platform}</Badge>
                  <Badge color={m.sentiment === 'positive' ? '#22c55e' : m.sentiment === 'negative' ? '#ef4444' : '#fbbf24'} style={{ fontSize: 8 }}>{m.type}</Badge>
                  {!m.read && <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ffcc', alignSelf: 'center' }} />}
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && <div style={{ textAlign: 'center', padding: 40, color: 'rgba(255,255,255,0.3)' }}>No messages matching your filters.</div>}
        </div>

        {/* Detail Pane */}
        {selected && (
          <div style={{ width: 380, flexShrink: 0, borderLeft: '1px solid rgba(255,255,255,0.06)', paddingLeft: 16 }}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
              <Avatar name={selected.user} color={platformColor(selected.platform)} size={44} />
              <div>
                <div style={{ fontWeight: 'bold', fontSize: 14 }}>{selected.user}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{selected.platform} · {selected.type} · {selected.time}</div>
              </div>
            </div>
            <Card style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 13, lineHeight: 1.7 }}>{selected.text}</div>
            </Card>
            {selected.trackRef && (
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', marginBottom: 12 }}>Re: {selected.trackRef}</div>
            )}
            <div style={{ display: 'flex', gap: 8, flexDirection: 'column' }}>
              <textarea value={replyText} onChange={e => setReplyText(e.target.value)} placeholder="Type your reply..." rows={3}
                style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid rgba(0,255,204,0.2)', borderRadius: 6, color: '#fff', padding: 12, fontFamily: "'Space Mono',monospace", fontSize: 12, resize: 'vertical', outline: 'none' }} />
              <div style={{ display: 'flex', gap: 8 }}>
                <Btn small accent="#00ffcc" onClick={() => setReplyText('')}>SEND REPLY</Btn>
                <Btn small onClick={() => setReplyText("Thanks for the love! More coming soon.")}>AI SUGGEST</Btn>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
