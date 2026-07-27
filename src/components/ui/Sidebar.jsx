import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import { LogoMark } from '../Logo';

const NAV = [
  { label:'Dashboard',     path:'/dashboard',              icon:'LayoutDashboard' },
  { label:'Conversations', path:'/conversations',          icon:'MessageCircle', badge:2 },
  { label:'Bookings',      path:'/booking-management',     icon:'Calendar' },
  { label:'Analytics',     path:'/analytics-dashboard',    icon:'BarChart3' },
  { label:'Integrations',  path:'/integration-management', icon:'Puzzle' },
  { label:'Payments',      path:'/payment-processing',     icon:'CreditCard' },
  { label:'Agent Setup',   path:'/agent-setup-wizard',     icon:'Bot' },
];

const BOTTOM = [
  { label:'Settings', path:'/settings', icon:'Settings' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [tooltip, setTooltip] = useState(null);
  const isActive = (path) => location.pathname === path;

  const NavBtn = ({ item }) => {
    const active = isActive(item.path);
    return (
      <div style={{ position:'relative' }}>
        <button 
          className={`sidebar-icon-btn ${active ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
          onMouseEnter={() => setTooltip(item.label)}
          onMouseLeave={() => setTooltip(null)}
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            border: active ? '1px solid rgba(139,92,246,0.3)' : '1px solid transparent',
            background: active ? 'rgba(139,92,246,0.18)' : 'transparent',
            color: active ? '#a8ff3e' : 'rgba(238,234,248,0.5)',
            boxShadow: active ? '0 0 16px rgba(139,92,246,0.2)' : 'none',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            position: 'relative'
          }}
          title={item.label}
        >
          <Icon name={item.icon} size={19} />
          {item.badge > 0 && (
            <span style={{ 
              position:'absolute', 
              top:4, 
              right:4, 
              width:7, 
              height:7, 
              borderRadius:'50%', 
              background:'#a8ff3e', 
              boxShadow: '0 0 8px #a8ff3e'
            }} />
          )}
        </button>
        {tooltip === item.label && (
          <div style={{ 
            position:'absolute', 
            left:'100%', 
            top:'50%', 
            transform:'translateY(-50%)', 
            marginLeft:14, 
            background:'rgba(15,10,40,0.92)', 
            border:'1px solid rgba(255,255,255,0.08)', 
            borderRadius:10, 
            padding:'0.45rem 0.9rem', 
            whiteSpace:'nowrap', 
            zIndex:400, 
            boxShadow:'0 10px 30px rgba(0,0,0,0.5)',
            backdropFilter: 'blur(12px)',
          }}>
            <span style={{ fontSize:'0.78rem', fontWeight:600, color:'#eeeaf8', fontFamily: 'Syne, sans-serif' }}>{item.label}</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <aside 
        style={{ 
          position:'fixed', 
          top: 12, 
          left: 12, 
          bottom: 12, 
          width: 68, 
          zIndex: 100, 
          display: 'flex', 
          flexDirection: 'column', 
          background: 'rgba(255,255,255,0.02)', 
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 20,
          backdropFilter: 'blur(24px)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        }} 
        className="hide-below-lg"
      >
        <div style={{ height: 68, display:'flex', alignItems:'center', justifyContent:'center', borderBottom:'1px solid rgba(255,255,255,0.06)', cursor:'pointer' }} onClick={() => navigate('/')}>
          <LogoMark size={30} />
        </div>
        <nav style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', padding:'1.5rem 0', gap:8 }}>
          {NAV.map(item => <NavBtn key={item.path} item={item} />)}
        </nav>
        <div style={{ padding:'1.5rem 0', display:'flex', flexDirection:'column', alignItems:'center', gap:8, borderTop:'1px solid rgba(255,255,255,0.06)' }}>
          {BOTTOM.map(item => <NavBtn key={item.path} item={item} />)}
          <div style={{ marginTop:8, width:36, height:36, borderRadius:'50%', background:'linear-gradient(135deg, #8b5cf6, #7c3aed)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', fontWeight:700, color:'#fff', cursor:'pointer', border: '1px solid rgba(255,255,255,0.2)' }}>JD</div>
        </div>
      </aside>

      <nav style={{ position:'fixed', bottom:12, left:12, right:12, height:64, background:'rgba(15,10,40,0.75)', backdropFilter:'blur(24px)', border:'1px solid rgba(255,255,255,0.08)', borderRadius: 20, display:'flex', alignItems:'center', justifyContent:'space-around', zIndex:100, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }} className="show-below-lg">
        {NAV.slice(0, 5).map(item => {
          const active = isActive(item.path);
          return (
            <button key={item.path} onClick={() => navigate(item.path)}
              style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:3, color: active ? '#a8ff3e' : 'rgba(238,234,248,0.5)', background:'none', border:'none', cursor:'pointer', padding:'0.4rem', transition: 'all 0.2s' }}>
              <Icon name={item.icon} size={19} />
              <span style={{ fontSize:'0.62rem', fontWeight:600, fontFamily: 'Syne, sans-serif' }}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <style>{`
        @media (min-width:1024px) { .show-below-lg { display:none !important; } }
        @media (max-width:1023px) { .hide-below-lg { display:none !important; } }
      `}</style>
    </>
  );
}