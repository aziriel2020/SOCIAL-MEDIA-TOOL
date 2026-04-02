import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import { Card, Btn, SectionTitle, Avatar, Badge, EmptyState } from '../components/UI';
import { generateId } from '../utils/helpers';

const ROLES = ['Owner', 'Admin', 'Manager', 'Editor', 'Viewer', 'Client'];

export default function Team() {
  const { teamMembers, setTeamMembers, approvalQueue, setApprovalQueue } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Editor' });

  const addMember = () => {
    if (!newMember.name || !newMember.email) return;
    setTeamMembers(prev => [...prev, { id: generateId(), ...newMember, avatar: newMember.name[0]?.toUpperCase() || '?' }]);
    setNewMember({ name: '', email: '', role: 'Editor' });
    setShowAdd(false);
  };

  const removeMember = (id) => {
    if (id === 'owner') return;
    setTeamMembers(prev => prev.filter(m => m.id !== id));
  };

  const activityLog = [
    { user: 'JCAY', action: 'Generated post for THE LONGER TABLE (TikTok/FR)', time: '2m ago' },
    { user: 'JCAY', action: 'Changed status of HONEST GLASS to "ready"', time: '15m ago' },
    { user: 'JCAY', action: 'Exported full calendar to .ICS', time: '1h ago' },
    { user: 'System', action: 'Auto-saved all workspace notes', time: '2h ago' },
    { user: 'JCAY', action: 'Scanned trends for BRICK BY BRICK', time: '3h ago' },
  ];

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: '#c084fc', letterSpacing: 3, margin: 0 }}>TEAM & COLLABORATION</h2>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>Manage team members, roles, approvals, and activity</div>
        </div>
        <Btn accent="#c084fc" onClick={() => setShowAdd(!showAdd)}>{showAdd ? 'CANCEL' : '+ INVITE MEMBER'}</Btn>
      </div>

      {/* Add Member */}
      {showAdd && (
        <Card accent="#c084fc" style={{ marginBottom: 20 }}>
          <SectionTitle color="#c084fc">INVITE TEAM MEMBER</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 12 }}>
            <input placeholder="Name" value={newMember.name} onChange={e => setNewMember(p => ({ ...p, name: e.target.value }))}
              style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }} />
            <input placeholder="Email" value={newMember.email} onChange={e => setNewMember(p => ({ ...p, email: e.target.value }))}
              style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }} />
            <select value={newMember.role} onChange={e => setNewMember(p => ({ ...p, role: e.target.value }))}
              style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: 10, borderRadius: 6 }}>
              {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <Btn accent="#c084fc" onClick={addMember}>SEND INVITE</Btn>
        </Card>
      )}

      {/* Team Members */}
      <SectionTitle color="#c084fc">TEAM MEMBERS ({teamMembers.length})</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12, marginBottom: 30 }}>
        {teamMembers.map(m => (
          <Card key={m.id} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Avatar name={m.name} color="#c084fc" size={40} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 'bold', color: '#fff' }}>{m.name}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{m.email}</div>
            </div>
            <Badge color={m.role === 'Owner' ? '#facc15' : m.role === 'Admin' ? '#00ffcc' : '#c084fc'}>{m.role}</Badge>
            {m.id !== 'owner' && <Btn small style={{ color: '#ff4444', borderColor: 'rgba(255,68,68,0.3)' }} onClick={() => removeMember(m.id)}>X</Btn>}
          </Card>
        ))}
      </div>

      {/* Approval Queue */}
      <SectionTitle color="#facc15">APPROVAL QUEUE</SectionTitle>
      <Card style={{ marginBottom: 30 }}>
        {approvalQueue.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 30, color: 'rgba(255,255,255,0.3)', fontSize: 12 }}>
            No posts pending approval. Posts submitted by Editors will appear here for Manager/Owner review.
          </div>
        ) : (
          approvalQueue.map(item => (
            <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ flex: 1, fontSize: 12 }}>{item.content}</div>
              <Btn small accent="#22c55e">APPROVE</Btn>
              <Btn small style={{ color: '#ff4444' }}>REJECT</Btn>
            </div>
          ))
        )}
      </Card>

      {/* Activity Log */}
      <SectionTitle color="#00e5ff">ACTIVITY LOG</SectionTitle>
      <Card>
        {activityLog.map((entry, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: i < activityLog.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
            <Avatar name={entry.user} color={entry.user === 'System' ? '#64748b' : '#c084fc'} size={28} />
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: 12, color: '#fff' }}>{entry.action}</span>
            </div>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>{entry.time}</span>
          </div>
        ))}
      </Card>

      {/* Employee Advocacy */}
      <Card accent="#22c55e" style={{ marginTop: 24 }}>
        <SectionTitle color="#22c55e">EMPLOYEE ADVOCACY</SectionTitle>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>
          Share approved content to team members' personal profiles with one click.<br />
          <i style={{ color: 'rgba(255,255,255,0.4)' }}>Invite team members and connect their accounts to enable advocacy sharing.</i>
        </div>
      </Card>
    </div>
  );
}
