import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Bot } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const role = location.state?.role || 'student';
  const [error, setError] = useState('');
  
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });
      const data = await response.json();
      
      if (data.success) {
        navigate('/dashboard', { state: { role: data.role } });
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Connection refused. Is the Python backend running?');
    }
  };

  return (
    <div style={{
      position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '40px', background: 'var(--bg-color)',
      fontFamily: "'Inter', sans-serif", overflow: 'hidden'
    }}>
      {/* Ambient Orbs */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', width: '500px', height: '500px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.12)', filter: 'blur(120px)', top: '-150px', left: '-100px' }} />
        <div style={{ position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.08)', filter: 'blur(120px)', bottom: '-100px', right: '-50px' }} />
        <div style={{ position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.06)', filter: 'blur(100px)', top: '40%', right: '20%' }} />
      </div>

      {/* Back Button */}
      <motion.button
        onClick={() => navigate('/')}
        whileHover={{ scale: 1.1, x: -3 }}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'absolute', top: '32px', left: '32px', width: '48px', height: '48px',
          borderRadius: '14px', background: 'var(--table-border)', backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', zIndex: 10, color: 'var(--text-muted)', transition: 'all 0.3s ease'
        }}
      >
        <ArrowLeft size={22} />
      </motion.button>

      {/* Main Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '28px', width: '100%', maxWidth: '440px', zIndex: 1 }}
      >
        
        {/* Logo */}
        <motion.div 
          onClick={() => navigate('/')}
          whileHover={{ scale: 1.05 }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
        >
          <div style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-main)', boxShadow: '0 0 24px rgba(99,102,241,0.4)'
          }}>
            <Bot size={22} />
          </div>
          <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.6rem', fontWeight: 900, color: 'var(--text-main)' }}>Frontier</span>
        </motion.div>

        {/* Login Card */}
        <div style={{
          width: '100%', background: 'var(--glass-bg)', backdropFilter: 'blur(24px)',
          borderRadius: '24px', padding: '44px 36px', border: '1px solid rgba(255,255,255,0.07)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.4)'
        }}>
          
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>
              Welcome
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              Sign in to continue to your dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {error && (
              <div style={{ background: 'var(--danger-glow)', color: 'var(--danger-color)', padding: '12px 16px', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid rgba(239,68,68,0.2)' }}>
                {error}
              </div>
            )}

            {/* Role Badge */}
            <div style={{ textAlign: 'center', marginBottom: '4px' }}>
              <span style={{ 
                background: 'rgba(99,102,241,0.12)', color: 'var(--primary-lighter)', 
                padding: '6px 18px', borderRadius: '50px', fontSize: '0.78rem', fontWeight: 700,
                textTransform: 'uppercase', letterSpacing: '1.5px', border: '1px solid rgba(99,102,241,0.2)'
              }}>
                {role} Login
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Email Address</label>
              <input 
                type="email" 
                placeholder={role === 'admin' ? "admin@example.com" : "test@example.com (default)"} 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  padding: '14px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)',
                  background: 'var(--glass-hover)', fontSize: '0.95rem', outline: 'none',
                  color: 'var(--text-main)', transition: 'all 0.3s ease'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'var(--glass-hover-strong)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Password</label>
              <input 
                type="password" 
                placeholder={role === 'admin' ? "admin123" : "password123 (default)"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  padding: '14px 16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)',
                  background: 'var(--glass-hover)', fontSize: '0.95rem', outline: 'none',
                  color: 'var(--text-main)', transition: 'all 0.3s ease'
                }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(99,102,241,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.1)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'var(--glass-hover-strong)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>

            <div style={{ textAlign: 'right', marginTop: '-8px' }}>
              <a href="#" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary-light)', textDecoration: 'none' }}>
                Forgot Password?
              </a>
            </div>

            <motion.button 
              type="submit"
              whileHover={{ scale: 1.02, boxShadow: '0 8px 30px rgba(99,102,241,0.4)' }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '16px', borderRadius: '14px', fontSize: '1.05rem', marginTop: '8px',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'var(--text-main)',
                border: 'none', fontWeight: 700, cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(99,102,241,0.3)', transition: 'all 0.3s ease'
              }}
            >
              Sign In
            </motion.button>

            <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted-heavy)', marginTop: '8px' }}>
              Quick Tip: Use <b style={{ color: 'var(--text-muted)' }}>{role === 'admin' ? 'admin@example.com' : 'test@example.com'}</b> / <b style={{ color: 'var(--text-muted)' }}>{role === 'admin' ? 'admin123' : 'password123'}</b>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
