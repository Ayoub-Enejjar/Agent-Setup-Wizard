import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Sidebar from '../../components/ui/Sidebar';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import { useAgent } from '../../context/agentContext';

const TABS = ['Profile', 'Agent', 'Channels', 'Notifications'];

const CHANNEL_OPTIONS = [
  { id: 'website',   label: 'Website Chat',      icon: 'Globe',         desc: 'Embed AI chat on your website' },
  { id: 'whatsapp',  label: 'WhatsApp Business', icon: 'MessageCircle', desc: 'Automated WhatsApp messaging' },
  { id: 'instagram', label: 'Instagram DM',       icon: 'Instagram',     desc: 'Reply to Instagram DMs automatically' },
];

export default function Settings() {
  const { config, setConfig, resetAgent } = useAgent();
  const [tab, setTab] = useState('Profile');
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    businessName:  config.businessName  || '',
    businessEmail: config.businessEmail || '',
    contactPhone:  config.contactPhone  || '',
    websiteUrl:    config.websiteUrl    || '',
    personality:   config.personality   || 'professional',
    channels:      config.channels      || ['website'],
    whatsappNumber:    config.whatsappNumber    || '',
    instagramHandle:   config.instagramHandle   || '',
    notifNewMessage:   true,
    notifNewBooking:   true,
    notifPayment:      false,
    notifWeeklyReport: true,
  });

  const pageRef = useRef(null);

  useEffect(() => {
    gsap.from(pageRef.current?.querySelectorAll('.settings-card') || [], {
      opacity: 0,
      y: 20,
      stagger: 0.08,
      duration: 0.5,
      ease: 'power2.out',
    });
  }, [tab]);

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const toggleChannel = (id) => {
    setForm(prev => ({
      ...prev,
      channels: prev.channels.includes(id)
        ? prev.channels.filter(c => c !== id)
        : [...prev.channels, id],
    }));
  };

  const handleSave = () => {
    setConfig({
      businessName:   form.businessName,
      businessEmail:  form.businessEmail,
      contactPhone:   form.contactPhone,
      websiteUrl:     form.websiteUrl,
      personality:    form.personality,
      channels:       form.channels,
      whatsappNumber: form.whatsappNumber,
      instagramHandle:form.instagramHandle,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const InputRow = ({ label, value, onChange, placeholder, type = 'text' }) => (
    <div style={{ marginBottom: '1.25rem' }}>
      <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'rgba(245,243,239,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="input-dark"
      />
    </div>
  );

  const Toggle = ({ label, desc, checked, onChange }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div>
        <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#f5f3ef', marginBottom: '0.15rem' }}>{label}</div>
        {desc && <div style={{ fontSize: '0.75rem', color: 'rgba(139,138,168,0.6)' }}>{desc}</div>}
      </div>
      <button onClick={() => onChange(!checked)}
        style={{
          width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
          background: checked ? '#8b5cf6' : 'rgba(255,255,255,0.08)',
          position: 'relative', transition: 'background 0.2s', flexShrink: 0,
        }}>
        <div style={{
          width: 18, height: 18, borderRadius: '50%', background: '#fff',
          position: 'absolute', top: 3,
          left: checked ? 23 : 3,
          transition: 'left 0.2s',
          boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
        }} />
      </button>
    </div>
  );

  return (
    <div ref={pageRef} style={{ minHeight: '100vh', background: '#060610' }}>
      <Sidebar />
      <div className="sidebar-offset" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header />
        <main style={{ flex: 1, padding: '2.5rem clamp(1.25rem,3vw,2.5rem) 6rem', maxWidth: 860, margin: '0 auto', width: '100%' }}>

          {/* Page heading */}
          <div style={{ marginBottom: '2rem' }}>
            <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.6rem,3.5vw,2.2rem)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.3rem' }}>Settings</h1>
            <p style={{ color: 'rgba(245,243,239,0.35)', fontSize: '0.88rem' }}>Manage your workspace, agent, and notifications.</p>
          </div>

          {/* Tab navigation */}
          <div style={{ display: 'flex', gap: 4, marginBottom: '2rem', background: 'rgba(14,14,28,0.6)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: 4 }}>
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{
                  flex: 1, padding: '0.55rem', borderRadius: 9, border: 'none', cursor: 'pointer', fontSize: '0.82rem', fontFamily: 'Syne, sans-serif', fontWeight: 600, transition: 'all 0.2s',
                  background: tab === t ? '#8b5cf6' : 'transparent',
                  color: tab === t ? '#fff' : 'rgba(139,138,168,0.7)',
                }}>{t}</button>
            ))}
          </div>

          {/* ─── PROFILE ─── */}
          {tab === 'Profile' && (
            <div className="settings-card" style={{ background: 'rgba(14,14,28,0.7)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '2rem' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.5rem', color: '#f5f3ef' }}>Business Profile</h2>
              <InputRow label="Business Name"  value={form.businessName}  onChange={v => update('businessName', v)}  placeholder="e.g. Downtown Salon" />
              <InputRow label="Contact Email"  value={form.businessEmail} onChange={v => update('businessEmail', v)} placeholder="hello@yourbusiness.com" type="email" />
              <InputRow label="Phone Number"   value={form.contactPhone}  onChange={v => update('contactPhone', v)}  placeholder="+1 (555) 000-0000" />
              <InputRow label="Website URL"    value={form.websiteUrl}    onChange={v => update('websiteUrl', v)}    placeholder="https://yourbusiness.com" />
            </div>
          )}

          {/* ─── AGENT ─── */}
          {tab === 'Agent' && (
            <div className="settings-card" style={{ background: 'rgba(14,14,28,0.7)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '2rem' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.5rem', color: '#f5f3ef' }}>AI Agent Behaviour</h2>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, color: 'rgba(245,243,239,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Personality Tone</label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                  {['professional', 'friendly', 'concise'].map(p => (
                    <button key={p} onClick={() => update('personality', p)}
                      style={{
                        padding: '0.85rem', borderRadius: 12, border: `1px solid ${form.personality === p ? '#8b5cf6' : 'rgba(255,255,255,0.08)'}`,
                        background: form.personality === p ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.03)',
                        color: form.personality === p ? '#a78bfa' : 'rgba(245,243,239,0.5)',
                        cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize',
                        fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.85rem',
                      }}>{p}</button>
                  ))}
                </div>
              </div>
              <div style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)', borderRadius: 12, padding: '1rem 1.25rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                <Icon name="Info" size={15} style={{ color: '#a78bfa', marginTop: 1, flexShrink: 0 }} />
                <p style={{ fontSize: '0.82rem', color: 'rgba(245,243,239,0.55)', lineHeight: 1.6 }}>
                  The AI agent uses your business profile and selected tone to craft responses. You can always override manually in the Conversations inbox.
                </p>
              </div>
              <div style={{ marginTop: '1.5rem' }}>
                <button className="btn-ghost" style={{ fontSize: '0.82rem', padding: '0.55rem 1.1rem', color: '#f87171', borderColor: 'rgba(239,68,68,0.2)' }}
                  onClick={() => { if (window.confirm('Reset all agent data? This cannot be undone.')) resetAgent(); }}>
                  <Icon name="Trash2" size={13} /> Reset Agent Data
                </button>
              </div>
            </div>
          )}

          {/* ─── CHANNELS ─── */}
          {tab === 'Channels' && (
            <div className="settings-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {CHANNEL_OPTIONS.map(ch => {
                const active = form.channels.includes(ch.id);
                return (
                  <div key={ch.id} onClick={() => toggleChannel(ch.id)}
                    style={{
                      background: 'rgba(14,14,28,0.7)', border: `1px solid ${active ? 'rgba(139,92,246,0.3)' : 'rgba(255,255,255,0.07)'}`,
                      borderRadius: 16, padding: '1.25rem 1.5rem', cursor: 'pointer', transition: 'all 0.2s',
                      display: 'flex', alignItems: 'center', gap: '1rem',
                    }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: active ? 'rgba(139,92,246,0.15)' : 'rgba(255,255,255,0.04)', border: `1px solid ${active ? 'rgba(139,92,246,0.25)' : 'rgba(255,255,255,0.07)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: active ? '#a78bfa' : 'rgba(139,138,168,0.5)', flexShrink: 0, transition: 'all 0.2s' }}>
                      <Icon name={ch.icon} size={18} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: '#f5f3ef', marginBottom: '0.15rem' }}>{ch.label}</div>
                      <div style={{ fontSize: '0.77rem', color: 'rgba(139,138,168,0.6)' }}>{ch.desc}</div>
                      {ch.id === 'whatsapp' && active && (
                        <input className="input-dark" style={{ marginTop: '0.6rem', fontSize: '0.8rem', height: 34 }}
                          placeholder="+1 (555) 000-0000"
                          value={form.whatsappNumber}
                          onChange={e => { e.stopPropagation(); update('whatsappNumber', e.target.value); }}
                          onClick={e => e.stopPropagation()}
                        />
                      )}
                      {ch.id === 'instagram' && active && (
                        <input className="input-dark" style={{ marginTop: '0.6rem', fontSize: '0.8rem', height: 34 }}
                          placeholder="@yourusername"
                          value={form.instagramHandle}
                          onChange={e => { e.stopPropagation(); update('instagramHandle', e.target.value); }}
                          onClick={e => e.stopPropagation()}
                        />
                      )}
                    </div>
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                      background: active ? '#8b5cf6' : 'rgba(255,255,255,0.06)',
                      border: `1px solid ${active ? '#8b5cf6' : 'rgba(255,255,255,0.1)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.2s',
                    }}>
                      {active && <Icon name="Check" size={11} style={{ color: '#fff' }} />}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ─── NOTIFICATIONS ─── */}
          {tab === 'Notifications' && (
            <div className="settings-card" style={{ background: 'rgba(14,14,28,0.7)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '2rem' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.25rem', color: '#f5f3ef' }}>Notifications</h2>
              <p style={{ fontSize: '0.8rem', color: 'rgba(139,138,168,0.6)', marginBottom: '1.5rem' }}>Choose when you want to be notified.</p>
              <Toggle label="New Message"      desc="When a customer sends a new message"        checked={form.notifNewMessage}   onChange={v => update('notifNewMessage', v)} />
              <Toggle label="New Booking"      desc="When a booking is created or confirmed"     checked={form.notifNewBooking}   onChange={v => update('notifNewBooking', v)} />
              <Toggle label="Payment Received" desc="When a payment is completed"                checked={form.notifPayment}      onChange={v => update('notifPayment', v)} />
              <Toggle label="Weekly Report"    desc="Weekly summary of conversations & revenue" checked={form.notifWeeklyReport} onChange={v => update('notifWeeklyReport', v)} />
            </div>
          )}

          {/* Save button */}
          <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button className="btn-volt" style={{ fontSize: '0.88rem', padding: '0.7rem 1.75rem' }} onClick={handleSave}>
              <Icon name="Save" size={14} /> Save Changes
            </button>
            {saved && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', color: '#4ade80' }}>
                <Icon name="CheckCircle" size={14} /> Saved!
              </span>
            )}
          </div>
        </main>
      </div>
      <style>{`
        @media (min-width:1024px) { .sidebar-offset { margin-left:64px; } }
      `}</style>
    </div>
  );
}
