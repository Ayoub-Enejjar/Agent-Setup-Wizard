import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ArrowRight, Check, Bot } from 'lucide-react';
import Sidebar from '../../components/ui/Sidebar';
import Header from '../../components/ui/Header';
import { useAgent } from '../../context/agentContext';

const QUICK = [
  { icon: '💬', label: 'Test your agent', desc: 'Start a live AI conversation', action: 'chat', cta: 'Open chat' },
  { icon: '🔗', label: 'Share agent link', desc: 'Copy your public embed link', action: 'copy', cta: 'Copy link' },
  { icon: '⚙️', label: 'Edit agent settings', desc: 'Change name, tone, or channels', action: '/agent-setup-wizard', cta: 'Edit agent' },
];

const CHECKLIST = [
  { done: true,  label: 'Agent created',        sub: 'Your base agent is configured' },
  { done: false, label: 'Add to your website',  sub: 'Embed the chat widget on your site' },
  { done: false, label: 'Connect WhatsApp',      sub: 'Start receiving WhatsApp messages' },
];

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { config, stats, openChat } = useAgent();
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.dash-hero', {
        opacity: 0,
        y: 28,
        duration: 0.6,
        delay: 0.05,
        ease: 'power3.out',
      });
      gsap.from('.dash-card', {
        opacity: 0,
        y: 22,
        stagger: 0.1,
        duration: 0.55,
        delay: 0.2,
        ease: 'power2.out',
      });
      gsap.from('.dash-stat', {
        opacity: 0,
        y: 14,
        stagger: 0.07,
        duration: 0.45,
        delay: 0.45,
        ease: 'power2.out',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleQuickAction = (action) => {
    if (action === 'chat') openChat();
    else if (action === 'copy') {
      navigator.clipboard?.writeText(window.location.origin + '/chat');
    } else if (action) navigate(action);
  };

  return (
    <div ref={pageRef} style={{ minHeight: '100vh', background: '#060610' }}>
      <Sidebar />
      <div className="sidebar-offset" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <main style={{ flex: 1, padding: '2.5rem clamp(1.25rem,3vw,2.5rem) 6rem', maxWidth: 1000, margin: '0 auto', width: '100%' }}>

          {/* Greeting */}
          <div style={{ marginBottom: '2.5rem' }}>
            <h1 style={{
              fontFamily: 'Syne, sans-serif',
              fontSize: 'clamp(1.8rem,4vw,2.5rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              marginBottom: '0.35rem',
            }}>
              {getGreeting()} 👋
            </h1>
            <p style={{ color: 'rgba(245,243,239,0.35)', fontSize: '0.9rem' }}>
              Your agent is live and ready. Here's what to do next.
            </p>
          </div>

          {/* Hero card */}
          <div className="dash-hero" style={{
            background: 'rgba(14,14,28,0.7)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 20,
            padding: '3rem 2.5rem',
            textAlign: 'center',
            marginBottom: '1.25rem',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: '-40%', left: '50%', transform: 'translateX(-50%)',
              width: 500, height: 500, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 65%)',
              pointerEvents: 'none',
            }} />
            <div style={{ position: 'relative' }}>
              <div style={{
                width: 54, height: 54, borderRadius: 15,
                background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1.25rem', color: '#a78bfa',
              }}>
                <Bot size={24} />
              </div>
              <h2 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: 'clamp(1.3rem,3vw,1.85rem)',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                marginBottom: '0.6rem',
                color: '#f5f3ef',
              }}>
                No conversations yet
              </h2>
              <p style={{
                color: 'rgba(245,243,239,0.35)',
                maxWidth: 380, margin: '0 auto 2rem',
                lineHeight: 1.7, fontSize: '0.88rem',
              }}>
                Your agent is live but hasn't received any messages yet. Share the link or embed it on your site to get started.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn-volt" style={{ fontSize: '0.85rem', padding: '0.7rem 1.6rem' }}
                  onClick={() => navigate('/integration-management')}>
                  Configure channels <ArrowRight size={14} style={{ marginLeft: 4 }} />
                </button>
                <button className="btn-ghost" style={{ fontSize: '0.85rem', padding: '0.7rem 1.5rem' }}
                  onClick={openChat}>
                  Test conversation
                </button>
              </div>
            </div>
          </div>

          {/* 2-col grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.25rem' }} className="dash-2col">

            {/* Quick actions */}
            <div className="dash-card" style={{
              background: 'rgba(14,14,28,0.7)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16, padding: '1.75rem',
            }}>
              <h3 style={{
                fontFamily: 'Syne, sans-serif',
                fontSize: '0.72rem', fontWeight: 700,
                color: 'rgba(245,243,239,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase',
                marginBottom: '1.1rem',
              }}>Quick actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {QUICK.map(q => (
                  <div key={q.label}
                    onClick={() => handleQuickAction(q.action)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '0.85rem',
                      padding: '0.85rem', borderRadius: 12,
                      background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
                      cursor: 'pointer', transition: 'all 0.18s',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = 'rgba(139,92,246,0.25)';
                      e.currentTarget.style.background = 'rgba(139,92,246,0.06)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    }}
                  >
                    <div style={{
                      width: 36, height: 36, borderRadius: 10,
                      background: 'rgba(139,92,246,0.08)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1rem', flexShrink: 0,
                    }}>{q.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.84rem', color: '#f5f3ef', marginBottom: '0.1rem', fontFamily: 'Syne, sans-serif' }}>{q.label}</div>
                      <div style={{ fontSize: '0.73rem', color: 'rgba(245,243,239,0.3)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{q.desc}</div>
                    </div>
                    <span style={{ fontSize: '0.73rem', color: 'rgba(139,92,246,0.7)', fontWeight: 600, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 3 }}>
                      {q.cta} <ArrowRight size={11} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Setup progress */}
            <div className="dash-card" style={{
              background: 'rgba(14,14,28,0.7)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16, padding: '1.75rem',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.1rem' }}>
                <h3 style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '0.72rem', fontWeight: 700,
                  color: 'rgba(245,243,239,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase',
                }}>Setup progress</h3>
                <span style={{ fontSize: '0.72rem', color: '#8b5cf6', fontWeight: 600 }}>
                  {CHECKLIST.filter(c => c.done).length} / {CHECKLIST.length}
                </span>
              </div>
              {/* Progress bar */}
              <div style={{ height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.06)', marginBottom: '1.5rem', overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: 2,
                  background: 'linear-gradient(90deg, #8b5cf6, #a8ff3e)',
                  width: `${(CHECKLIST.filter(c => c.done).length / CHECKLIST.length) * 100}%`,
                  transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
                }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {CHECKLIST.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%', flexShrink: 0, marginTop: 1,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: item.done ? '#8b5cf6' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${item.done ? '#8b5cf6' : 'rgba(255,255,255,0.1)'}`,
                      color: '#fff', transition: 'all 0.2s',
                    }}>
                      {item.done && <Check size={11} />}
                    </div>
                    <div>
                      <div style={{
                        fontWeight: item.done ? 400 : 600,
                        fontSize: '0.84rem',
                        color: item.done ? 'rgba(245,243,239,0.35)' : '#f5f3ef',
                        textDecoration: item.done ? 'line-through' : 'none',
                        fontFamily: 'Syne, sans-serif',
                      }}>{item.label}</div>
                      <div style={{ fontSize: '0.73rem', color: 'rgba(245,243,239,0.25)', marginTop: '0.15rem' }}>{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stat strip */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px', background: 'rgba(255,255,255,0.06)',
            borderRadius: 16, overflow: 'hidden',
          }}>
            {[
              { label: 'Conversations', value: stats.totalConversations > 0 ? String(stats.totalConversations) : '—', sub: stats.totalConversations > 0 ? `${stats.totalResponses} AI responses` : 'Awaiting first message' },
              { label: 'Response time', value: '< 2s', sub: 'Average agent response' },
              { label: 'Uptime', value: '99.9%', sub: 'Platform availability' },
            ].map((stat, i) => (
              <div key={i} className="dash-stat" style={{
                background: 'rgba(14,14,28,0.7)',
                padding: '1.5rem', textAlign: 'center',
              }}>
                <div style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.04em',
                  color: stat.value === '—' ? 'rgba(245,243,239,0.15)' : '#f5f3ef',
                  marginBottom: '0.15rem',
                }}>{stat.value}</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(245,243,239,0.4)', marginBottom: '0.15rem' }}>{stat.label}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(245,243,239,0.2)' }}>{stat.sub}</div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <style>{`
        @media (min-width:1024px) { .sidebar-offset { margin-left:64px; } }
        @media (max-width:640px) {
          .dash-2col { grid-template-columns: 1fr !important; }
          div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}