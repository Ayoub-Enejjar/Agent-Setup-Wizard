import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';

const NotFound = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nf-404', {
        opacity: 0,
        scale: 0.85,
        duration: 0.7,
        ease: 'back.out(1.4)',
      });
      gsap.from('.nf-content', {
        opacity: 0,
        y: 24,
        duration: 0.55,
        delay: 0.2,
        ease: 'power2.out',
      });
      gsap.from('.nf-btn', {
        opacity: 0,
        y: 16,
        duration: 0.45,
        delay: 0.4,
        stagger: 0.08,
        ease: 'power2.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: '100vh',
        background: '#060610',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background orbs */}
      <div style={{
        position: 'absolute', top: '20%', left: '30%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '15%', right: '25%',
        width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(168,255,62,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* 404 number */}
      <div className="nf-404" style={{
        fontFamily: 'Syne, sans-serif',
        fontSize: 'clamp(7rem, 18vw, 14rem)',
        fontWeight: 800,
        letterSpacing: '-0.06em',
        lineHeight: 1,
        marginBottom: '1rem',
        background: 'linear-gradient(135deg, rgba(139,92,246,0.6), rgba(139,92,246,0.1))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        userSelect: 'none',
      }}>
        404
      </div>

      {/* Message */}
      <div className="nf-content" style={{ textAlign: 'center', maxWidth: 440, marginBottom: '2.5rem' }}>
        <h1 style={{
          fontFamily: 'Syne, sans-serif',
          fontSize: 'clamp(1.5rem, 4vw, 2rem)',
          fontWeight: 700,
          letterSpacing: '-0.025em',
          color: '#f5f3ef',
          marginBottom: '0.75rem',
        }}>
          Page not found
        </h1>
        <p style={{
          fontSize: '0.92rem',
          color: 'rgba(245,243,239,0.4)',
          lineHeight: 1.7,
        }}>
          This page doesn't exist or was moved. Let's get you back to the dashboard.
        </p>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          className="nf-btn btn-volt"
          onClick={() => navigate('/dashboard')}
          style={{ fontSize: '0.88rem', padding: '0.7rem 1.75rem' }}
        >
          Back to Dashboard
        </button>
        <button
          className="nf-btn btn-ghost"
          onClick={() => window.history.back()}
          style={{ fontSize: '0.88rem', padding: '0.7rem 1.5rem' }}
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default NotFound;
