import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import Sidebar from '../../components/ui/Sidebar';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import { useAgent } from '../../context/agentContext';

const CHANNELS = {
  whatsapp: { label: 'WhatsApp', color: '#25D366', icon: 'MessageCircle' },
  instagram: { label: 'Instagram', color: '#E1306C', icon: 'Instagram' },
  website:   { label: 'Web Chat', color: '#8b5cf6', icon: 'Globe' },
  sms:       { label: 'SMS',      color: '#fbbf24', icon: 'Smartphone' },
};

const SEED_CONVERSATIONS = [
  {
    id: 'conv_1',
    contact: 'Sarah Johnson',
    initials: 'SJ',
    channel: 'whatsapp',
    lastMessage: 'Can I reschedule my appointment to Friday?',
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
    unread: 2,
    status: 'open',
    messages: [
      { id: 1, role: 'user',      text: 'Hello, I have a booking for tomorrow at 10am.',     ts: new Date(Date.now() - 20 * 60000) },
      { id: 2, role: 'assistant', text: 'Hi Sarah! I can see your booking for tomorrow at 10:00 AM for Hair Cut & Style. How can I help?', ts: new Date(Date.now() - 19 * 60000) },
      { id: 3, role: 'user',      text: 'Can I reschedule my appointment to Friday?',         ts: new Date(Date.now() - 2 * 60000) },
    ],
  },
  {
    id: 'conv_2',
    contact: 'Michael Chen',
    initials: 'MC',
    channel: 'instagram',
    lastMessage: "What are your prices for beard trim?",
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    unread: 0,
    status: 'open',
    messages: [
      { id: 1, role: 'user',      text: "Hey! What are your prices for beard trim?", ts: new Date(Date.now() - 15 * 60000) },
      { id: 2, role: 'assistant', text: 'Hi Michael! Our beard trim service is $35 and takes about 30 minutes. Would you like to book a slot?', ts: new Date(Date.now() - 14 * 60000) },
    ],
  },
  {
    id: 'conv_3',
    contact: 'Emily Rodriguez',
    initials: 'ER',
    channel: 'website',
    lastMessage: 'Thanks! I just booked online.',
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    unread: 0,
    status: 'resolved',
    messages: [
      { id: 1, role: 'user',      text: 'Do you do color treatments?',                         ts: new Date(Date.now() - 50 * 60000) },
      { id: 2, role: 'assistant', text: 'Yes! We offer full color treatments starting at $150. It usually takes 3 hours.',                 ts: new Date(Date.now() - 49 * 60000) },
      { id: 3, role: 'user',      text: 'Perfect. I want to go from brunette to blonde.',       ts: new Date(Date.now() - 48 * 60000) },
      { id: 4, role: 'assistant', text: "Great choice! I've sent you a booking link for our next available slot this week.",              ts: new Date(Date.now() - 47 * 60000) },
      { id: 5, role: 'user',      text: 'Thanks! I just booked online.',                       ts: new Date(Date.now() - 45 * 60000) },
    ],
  },
  {
    id: 'conv_4',
    contact: 'David Thompson',
    initials: 'DT',
    channel: 'whatsapp',
    lastMessage: 'Is the deposit refundable if I cancel?',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unread: 1,
    status: 'open',
    messages: [
      { id: 1, role: 'user',      text: 'Hi, I need to cancel my appointment.',                ts: new Date(Date.now() - 130 * 60000) },
      { id: 2, role: 'assistant', text: 'I\'m sorry to hear that, David. Your appointment is for Full Service on Jan 27. Cancellations made 24+ hours before are fully refundable.',   ts: new Date(Date.now() - 129 * 60000) },
      { id: 3, role: 'user',      text: 'Is the deposit refundable if I cancel?',              ts: new Date(Date.now() - 120 * 60000) },
    ],
  },
];

function formatTime(date) {
  const now = new Date();
  const diff = now - date;
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function Conversations() {
  const { conversations: ctxConversations, addConversation, config } = useAgent();
  const navigate = useNavigate();
  const [list, setList] = useState(SEED_CONVERSATIONS);
  const [active, setActive] = useState(SEED_CONVERSATIONS[0]);
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [filter, setFilter] = useState('all');
  const containerRef = useRef(null);
  const threadRef = useRef(null);

  useEffect(() => {
    gsap.from('.conv-list-item', {
      opacity: 0,
      x: -20,
      stagger: 0.06,
      duration: 0.45,
      ease: 'power2.out',
    });
    gsap.from('.conv-header-area', {
      opacity: 0,
      y: -12,
      duration: 0.4,
      ease: 'power2.out',
    });
  }, []);

  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
    if (active) {
      gsap.from('.msg-bubble', {
        opacity: 0,
        y: 10,
        stagger: 0.05,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  }, [active]);

  const handleSend = async () => {
    if (!reply.trim() || !active) return;
    setSending(true);
    const userMsg = { id: Date.now(), role: 'owner', text: reply.trim(), ts: new Date() };
    const updated = list.map(c =>
      c.id === active.id
        ? { ...c, messages: [...c.messages, userMsg], lastMessage: reply.trim(), timestamp: new Date() }
        : c
    );
    setList(updated);
    setActive(prev => ({ ...prev, messages: [...prev.messages, userMsg], lastMessage: reply.trim(), timestamp: new Date() }));
    setReply('');
    setSending(false);
  };

  const filtered = filter === 'all'
    ? list
    : filter === 'open'
    ? list.filter(c => c.status === 'open')
    : list.filter(c => c.unread > 0);

  const totalUnread = list.reduce((s, c) => s + c.unread, 0);

  return (
    <div style={{ minHeight: '100vh', background: '#060610', display: 'flex' }}>
      <Sidebar />
      <div className="sidebar-offset" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', overflow: 'hidden' }}>
        <Header />
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

          {/* LEFT — Conversation List */}
          <div style={{
            width: 320,
            flexShrink: 0,
            borderRight: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            flexDirection: 'column',
            background: '#080815',
          }}>
            {/* List Header */}
            <div className="conv-header-area" style={{ padding: '1.25rem 1.25rem 0.75rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div>
                  <h1 style={{ fontSize: '1.15rem', fontFamily: 'Syne, sans-serif', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '0.1rem' }}>
                    Conversations
                  </h1>
                  {totalUnread > 0 && (
                    <span className="badge-volt">{totalUnread} unread</span>
                  )}
                </div>
                <button className="btn-volt" style={{ padding: '0.4rem 0.9rem', fontSize: '0.75rem' }}
                  onClick={() => alert('New conversation started')}>
                  <Icon name="Plus" size={13} /> New
                </button>
              </div>
              {/* Search */}
              <div style={{ position: 'relative', marginBottom: '0.75rem' }}>
                <Icon name="Search" size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'rgba(139,138,168,0.5)' }} />
                <input className="input-dark" style={{ paddingLeft: '2.2rem', fontSize: '0.82rem', height: 36 }}
                  placeholder="Search conversations…" />
              </div>
              {/* Filter tabs */}
              <div style={{ display: 'flex', gap: 4 }}>
                {['all', 'open', 'unread'].map(f => (
                  <button key={f} onClick={() => setFilter(f)}
                    style={{
                      flex: 1, padding: '0.3rem', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600, textTransform: 'capitalize',
                      background: filter === f ? 'rgba(139,92,246,0.2)' : 'transparent',
                      color: filter === f ? '#a78bfa' : 'rgba(139,138,168,0.6)',
                      transition: 'all 0.15s',
                    }}>{f}</button>
                ))}
              </div>
            </div>

            {/* Conversation items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem' }}>
              {filtered.map(conv => {
                const ch = CHANNELS[conv.channel];
                const isActive = active?.id === conv.id;
                return (
                  <div key={conv.id} className="conv-list-item"
                    onClick={() => {
                      setActive(conv);
                      setList(prev => prev.map(c => c.id === conv.id ? { ...c, unread: 0 } : c));
                    }}
                    style={{
                      padding: '0.85rem 0.9rem',
                      borderRadius: 12,
                      marginBottom: 2,
                      cursor: 'pointer',
                      background: isActive ? 'rgba(139,92,246,0.12)' : 'transparent',
                      border: `1px solid ${isActive ? 'rgba(139,92,246,0.25)' : 'transparent'}`,
                      transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                    onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      {/* Avatar */}
                      <div style={{ position: 'relative', flexShrink: 0 }}>
                        <div style={{
                          width: 38, height: 38, borderRadius: '50%',
                          background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.7rem', fontWeight: 700, color: '#fff',
                        }}>{conv.initials}</div>
                        {/* channel dot */}
                        <div style={{
                          position: 'absolute', bottom: -1, right: -1,
                          width: 14, height: 14, borderRadius: '50%',
                          background: ch.color, border: '2px solid #080815',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Icon name={ch.icon} size={7} style={{ color: '#fff' }} />
                        </div>
                      </div>
                      {/* Text */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
                          <span style={{ fontSize: '0.83rem', fontWeight: 600, color: '#f5f3ef', fontFamily: 'Syne, sans-serif' }}>{conv.contact}</span>
                          <span style={{ fontSize: '0.67rem', color: 'rgba(139,138,168,0.5)', flexShrink: 0 }}>{formatTime(conv.timestamp)}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                          <span style={{ fontSize: '0.75rem', color: 'rgba(139,138,168,0.6)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', flex: 1 }}>
                            {conv.lastMessage}
                          </span>
                          {conv.unread > 0 && (
                            <span style={{ background: '#8b5cf6', color: '#fff', fontSize: '0.6rem', fontWeight: 700, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              {conv.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT — Thread */}
          {active ? (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              {/* Thread header */}
              <div style={{
                padding: '1rem 1.5rem',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                background: 'rgba(8,8,21,0.6)', backdropFilter: 'blur(8px)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700, color: '#fff' }}>
                    {active.initials}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', fontFamily: 'Syne, sans-serif' }}>{active.contact}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: CHANNELS[active.channel].color }} />
                      <span style={{ fontSize: '0.72rem', color: 'rgba(139,138,168,0.6)' }}>{CHANNELS[active.channel].label}</span>
                      <span className={active.status === 'resolved' ? 'badge-success' : 'badge-violet'} style={{ marginLeft: 4 }}>
                        {active.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn-ghost" style={{ padding: '0.4rem 0.9rem', fontSize: '0.75rem' }}>
                    <Icon name="UserCheck" size={13} /> Assign
                  </button>
                  <button className="btn-ghost" style={{ padding: '0.4rem 0.9rem', fontSize: '0.75rem' }}>
                    <Icon name="CheckCircle" size={13} /> Resolve
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div ref={threadRef} style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {active.messages.map((msg, i) => {
                  const isOwner = msg.role === 'owner';
                  const isAI = msg.role === 'assistant';
                  const isUser = msg.role === 'user';
                  return (
                    <div key={msg.id} className="msg-bubble"
                      style={{ display: 'flex', flexDirection: isUser ? 'row' : 'row-reverse', gap: '0.7rem', alignItems: 'flex-end' }}>
                      {isUser && (
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: `linear-gradient(135deg, ${CHANNELS[active.channel].color}44, ${CHANNELS[active.channel].color}22)`, border: `1px solid ${CHANNELS[active.channel].color}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ fontSize: '0.6rem', fontWeight: 700, color: CHANNELS[active.channel].color }}>{active.initials[0]}</span>
                        </div>
                      )}
                      {isAI && (
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon name="Bot" size={13} style={{ color: '#a78bfa' }} />
                        </div>
                      )}
                      {isOwner && (
                        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(168,255,62,0.15)', border: '1px solid rgba(168,255,62,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ fontSize: '0.6rem', fontWeight: 700, color: '#a8ff3e' }}>JD</span>
                        </div>
                      )}
                      <div style={{ maxWidth: '65%' }}>
                        <div style={{
                          padding: '0.7rem 1rem',
                          borderRadius: isUser ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
                          background: isUser
                            ? 'rgba(255,255,255,0.06)'
                            : isAI
                            ? 'rgba(139,92,246,0.15)'
                            : 'rgba(168,255,62,0.12)',
                          border: isUser
                            ? '1px solid rgba(255,255,255,0.08)'
                            : isAI
                            ? '1px solid rgba(139,92,246,0.2)'
                            : '1px solid rgba(168,255,62,0.2)',
                          fontSize: '0.85rem',
                          lineHeight: 1.6,
                          color: '#f5f3ef',
                        }}>
                          {msg.text}
                        </div>
                        <div style={{ fontSize: '0.67rem', color: 'rgba(139,138,168,0.4)', marginTop: 4, textAlign: isUser ? 'left' : 'right' }}>
                          {isAI ? '🤖 AI Agent · ' : isOwner ? '👤 You · ' : ''}{formatTime(msg.ts)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Reply Box */}
              <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(8,8,21,0.8)', backdropFilter: 'blur(8px)' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-end' }}>
                  <textarea
                    value={reply}
                    onChange={e => setReply(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                    placeholder="Reply manually… (Enter to send)"
                    rows={2}
                    className="input-dark"
                    style={{ flex: 1, resize: 'none', fontSize: '0.85rem', lineHeight: 1.5 }}
                  />
                  <button
                    className="btn-volt"
                    style={{ padding: '0.65rem 1.2rem', fontSize: '0.82rem', alignSelf: 'flex-end' }}
                    onClick={handleSend}
                    disabled={sending || !reply.trim()}
                  >
                    <Icon name="Send" size={14} /> Send
                  </button>
                </div>
                <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['Yes, we can reschedule!', 'Our prices start at $35.', 'Let me check availability for you.'].map(q => (
                    <button key={q} onClick={() => setReply(q)}
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 20, padding: '0.2rem 0.7rem', fontSize: '0.72rem', color: 'rgba(245,243,239,0.5)', cursor: 'pointer', transition: 'all 0.15s' }}
                      onMouseEnter={e => { e.currentTarget.style.color = '#f5f3ef'; e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)'; }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(245,243,239,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; }}
                    >{q}</button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem', color: 'rgba(139,138,168,0.4)' }}>
              <Icon name="MessageCircle" size={40} />
              <p style={{ fontSize: '0.9rem' }}>Select a conversation to view</p>
            </div>
          )}
        </div>
      </div>
      <style>{`
        @media (min-width:1024px) { .sidebar-offset { margin-left:64px; } }
        @media (max-width:767px) { div[style*="width: 320px"] { width:100% !important; } }
      `}</style>
    </div>
  );
}
