import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bot, ShieldCheck, BarChart3, Clock, LayoutDashboard, Zap, ChevronDown, Sparkles, Globe, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useTheme } from './ThemeContext';

/* ── Typewriter cycling component ── */
const ROLES = ['Technical Interviews.', 'Behavioral Rounds.', 'Cultural Assessments.', 'Screening Calls.', 'Coding Challenges.'];
const TypewriterCycle = () => {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const target = ROLES[idx];
    let timeout;
    if (!deleting && displayed.length < target.length) {
      timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 55);
    } else if (!deleting && displayed.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 32);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx]);
  return (
    <span style={{ color: 'var(--primary-lighter)' }}>
      {displayed}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        style={{ display: 'inline-block', width: 2, height: '1em', background: 'var(--primary-lighter)', marginLeft: 3, verticalAlign: 'middle', borderRadius: 2 }}
      />
    </span>
  );
};

/* ── Word-by-word stagger reveal ── */
const WordReveal = ({ text, style, wordStyle, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: '-60px' });
  const words = text.split(' ');
  return (
    <span ref={ref} style={style}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 22, filter: 'blur(4px)' }}
          animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 22, filter: 'blur(4px)' }}
          transition={{ delay: delay + i * 0.1, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'inline-block', marginRight: '0.28em', ...wordStyle }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

/* ── Count-up number ── */
const CountUp = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });
  const numericTarget = parseFloat(target.replace(/[^0-9.]/g, ''));
  const isFloat = target.includes('.');
  useEffect(() => {
    if (!inView) { setCount(0); return; }
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = (numericTarget / (duration / step));
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericTarget) { setCount(numericTarget); clearInterval(timer); }
      else setCount(start);
    }, step);
    return () => clearInterval(timer);
  }, [inView]);
  const display = isFloat ? count.toFixed(1) : Math.floor(count);
  return <span ref={ref}>{display}{suffix}</span>;
};

const Landing = () => {
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  /* Shimmer keyframes injected once */
  useEffect(() => {
    if (document.getElementById('shimmer-style')) return;
    const style = document.createElement('style');
    style.id = 'shimmer-style';
    style.textContent = `
      @keyframes shimmerMove {
        0%   { background-position: -200% center; }
        100% { background-position:  200% center; }
      }
      .shimmer-text {
        background: linear-gradient(90deg, #6366f1 0%, #a855f7 30%, #06b6d4 50%, #a855f7 70%, #6366f1 100%);
        background-size: 200% auto;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        animation: shimmerMove 3s linear infinite;
      }
    `;
    document.head.appendChild(style);
  }, []);

  const features = [
    { title: "AI-Powered Interviews", desc: "Conduct instant, conversational interviews powered by advanced AI that adapts questions in real-time.", icon: <Bot size={26} />, color: "#6366f1", glow: "rgba(99,102,241,0.25)" },
    { title: "Smart Proctoring", desc: "Multi-level proctoring with ID verification, secure browser, and real-time anomaly detection.", icon: <ShieldCheck size={26} />, color: "#06b6d4", glow: "rgba(6,182,212,0.25)" },
    { title: "Advanced Analytics", desc: "Get instant scorecards, behavioral insights, skill matrices, and detailed video reports.", icon: <BarChart3 size={26} />, color: "#10b981", glow: "rgba(16,185,129,0.25)" },
    { title: "24/7 Scheduling", desc: "Automated scheduling eliminates coordination hassles and speeds up global hiring significantly.", icon: <Clock size={26} />, color: "#f59e0b", glow: "rgba(245,158,11,0.25)" },
    { title: "Structured Evaluation", desc: "Standardized skill rubrics ensure consistent, unbiased assessment across all your candidates.", icon: <LayoutDashboard size={26} />, color: "#a855f7", glow: "rgba(168,85,247,0.25)" },
    { title: "Seamless Integration", desc: "Connects with your existing ATS and HR systems to sync candidates and reports effortlessly.", icon: <Zap size={26} />, color: "#ec4899", glow: "rgba(236,72,153,0.25)" }
  ];

  const steps = [
    { num: "01", title: "Upload Requirements", desc: "Upload your job description or sync directly from your ATS. Our AI identifies key competencies and suggests the best interview approach automatically.", side: "right", accent: "#6366f1" },
    { num: "02", title: "Configure Interview", desc: "AI-driven customization. Define difficulty levels, specific question types, and evaluation rubrics to match your needs perfectly.", side: "left", accent: "#06b6d4" },
    { num: "03", title: "Conduct Interview", desc: "Candidates complete the interview with adaptive questions, scenario-based prompts, and optional live coding — all with multi-level proctoring.", side: "right", accent: "#a855f7" },
    { num: "04", title: "Get Insights & Reports", desc: "Receive instant scorecards, video recordings, transcripts, skill matrices, and confidence scores — delivered right to your dashboard.", side: "left", accent: "#06b6d4" }
  ];

  const inputStyle = {
    padding: '14px 16px', borderRadius: '12px',
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'var(--glass-hover)',
    color: 'var(--text-main)', outline: 'none', fontSize: '0.95rem',
    width: '100%', boxSizing: 'border-box',
    fontFamily: 'Inter, sans-serif'
  };

  return (
    <div style={{ background: 'var(--landing-bg)', color: 'var(--landing-text)', fontFamily: "'Inter', sans-serif", overflowX: 'hidden', minHeight: '100vh' }}>


      {/* ── AMBIENT BACKGROUND ORBS ── */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <motion.div
          animate={{ x: [0, 50, -30, 0], y: [0, -40, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: '-15%', left: '-10%', width: '800px', height: '800px', borderRadius: '50%', background: 'radial-gradient(circle, var(--landing-orb1) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        <motion.div
          animate={{ x: [0, -40, 25, 0], y: [0, 50, -30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          style={{ position: 'absolute', top: '25%', right: '-12%', width: '700px', height: '700px', borderRadius: '50%', background: 'radial-gradient(circle, var(--landing-orb2) 0%, transparent 70%)', filter: 'blur(70px)' }}
        />
        <motion.div
          animate={{ x: [0, 30, -50, 0], y: [0, -25, 40, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut', delay: 9 }}
          style={{ position: 'absolute', bottom: '5%', left: '25%', width: '600px', height: '600px', borderRadius: '50%', background: 'radial-gradient(circle, var(--landing-orb3) 0%, transparent 70%)', filter: 'blur(80px)' }}
        />
        {/* Subtle grid overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(var(--landing-grid) 1px, transparent 1px), linear-gradient(90deg, var(--landing-grid) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />
      </div>

      {/* ── NAVIGATION ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        height: scrolled ? '64px' : '80px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '0 24px',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        background: scrolled
          ? isDark
            ? 'rgba(5, 8, 15, 0.45)'
            : 'rgba(243, 244, 246, 0.45)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(28px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(28px) saturate(180%)' : 'none',
        borderBottom: scrolled
          ? isDark
            ? '1px solid rgba(99, 102, 241, 0.15)'
            : '1px solid rgba(99, 102, 241, 0.12)'
          : 'none',
        boxShadow: scrolled
          ? isDark
            ? '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)'
            : '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.6)'
          : 'none',
      }}>
        <div style={{ maxWidth: '1200px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          {/* Logo */}
          <div onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', boxShadow: '0 0 20px rgba(99,102,241,0.4)' }}>
              <Bot size={20} />
            </div>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: scrolled ? '1.3rem' : '1.5rem', fontWeight: 900, color: 'var(--landing-text)', transition: 'font-size 0.3s' }}>Frontier</span>
          </div>

          {/* Links + CTA */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
            <div style={{ display: 'flex', gap: '32px', fontSize: '0.95rem', fontWeight: 500, color: 'var(--landing-text-sub)' }}>
              {[
                { label: 'Home', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
                { label: 'Features', action: () => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }) },
                { label: 'How it Works', action: () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }) }
              ].map(link => (
                <span
                  key={link.label}
                  onClick={link.action}
                  style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--landing-text)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--landing-text-sub)'}
                >{link.label}</span>
              ))}
            </div>

            <motion.button 
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              style={{ background: 'transparent', border: 'none', color: 'var(--landing-text)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            {/* Get Started Dropdown */}
            <div style={{ position: 'relative' }}>

              <motion.button
                whileHover={{ scale: 1.04, boxShadow: '0 0 28px rgba(99,102,241,0.5)' }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                style={{
                  padding: '11px 24px', borderRadius: '12px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: 'var(--text-main)', border: 'none', fontWeight: 700, fontSize: '0.92rem',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                   boxShadow: '0 0 20px rgba(99,102,241,0.3)', transition: 'box-shadow 0.3s'
                }}
              >
                Get Started
                <ChevronDown size={16} style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s' }} />
              </motion.button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <>
                    <div onClick={() => setIsDropdownOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: -1 }} />
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      style={{
                        position: 'absolute', top: 'calc(100% + 12px)', right: 0, width: '220px',
                        background: 'var(--landing-scrolled-bg)', backdropFilter: 'blur(24px)',
                        borderRadius: '16px', padding: '10px',
                        border: '1px solid var(--landing-nav-border)',
                        boxShadow: '0 24px 60px rgba(0,0,0,0.6)', zIndex: 1001
                      }}
                    >
                      {[{ label: 'Admin Console', role: 'admin' }, { label: 'Student Portal', role: 'student' }].map(opt => (
                        <div
                          key={opt.role}
                          onClick={() => { setIsDropdownOpen(false); navigate('/login', { state: { role: opt.role } }); }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary-glow-light)'; e.currentTarget.style.color = 'var(--primary-lighter)'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--landing-text-sub)'; }}
                          style={{ padding: '13px 16px', borderRadius: '10px', fontSize: '0.92rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: 'var(--landing-text-sub)' }}
                        >
                          {opt.label} <ArrowRight size={14} />
                        </div>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ position: 'relative', zIndex: 1, paddingTop: '190px', paddingBottom: '140px', textAlign: 'center' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 24px' }}>
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '8px 20px', borderRadius: '50px',
                background: 'var(--primary-glow-light)', border: '1px solid rgba(99,102,241,0.3)',
                fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary-lighter)',
                marginBottom: '40px', boxShadow: '0 0 24px rgba(99,102,241,0.12)'
              }}
            >
              <motion.span animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>
                <Sparkles size={14} />
              </motion.span>
              AI-Powered interview platform
            </motion.div>

            {/* Headline — word-by-word stagger */}
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(3.5rem, 11vw, 6.5rem)',
              fontWeight: 900, lineHeight: 0.95,
              letterSpacing: '-0.04em', marginBottom: '32px', color: 'var(--landing-text)',
              overflow: 'hidden'
            }}>
              {['Virtual'].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 60, rotateX: -40 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 0.1 + i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: 'inline-block', marginRight: '0.2em' }}
                >
                  {word}
                </motion.span>
              ))}
              <br />
              <motion.span
                initial={{ opacity: 0, y: 60, rotateX: -40 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.28, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: 'inline-block' }}
              >
                <span className="shimmer-text">Interviewer.</span>
              </motion.span>
            </h1>

            {/* Description — typewriter cycling */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              style={{ fontSize: '1.15rem', color: 'var(--landing-text-sub)', lineHeight: 1.8, maxWidth: '660px', margin: '0 auto 12px', fontWeight: 400 }}
            >
              Experience the future of hiring — AI-powered,{' '}
              <br />
              personalised, and blazing fast.
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.72, duration: 0.5 }}
              style={{ fontSize: '1.1rem', minHeight: '1.8em', marginBottom: '44px', fontWeight: 600 }}
            >
              Built for &nbsp;<TypewriterCycle />
            </motion.div>

            {/* CTA */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(99,102,241,0.55)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/contact')}
                style={{
                  padding: '20px 64px', borderRadius: '16px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  color: 'var(--text-main)', border: 'none', fontWeight: 800, fontSize: '1.1rem',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px',
                  boxShadow: '0 0 32px rgba(99,102,241,0.35)', transition: 'box-shadow 0.3s'
                }}
              >
                Contact Us <ArrowRight size={20} />
              </motion.button>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              style={{
                display: 'flex', justifyContent: 'center', gap: '64px',
                marginTop: '88px', paddingTop: '56px',
                borderTop: '1px solid var(--landing-nav-border)'
              }}
            >
              {[
                { val: '10', suffix: 'x', label: 'Faster Hiring' },
                { val: '98', suffix: '%', label: 'Accuracy Rate' },
                { val: '247', suffix: '', label: 'Always Available', display: '24/7' },
                { val: '500', suffix: '+', label: 'Companies Trust Us' }
              ].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.12, duration: 0.5 }}
                  style={{ textAlign: 'center' }}
                >
                  <div style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--landing-text)', fontFamily: "'Space Grotesk', sans-serif", marginBottom: '4px' }}>
                    {s.display ? s.display : <><CountUp target={s.val} />{s.suffix}</>}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--landing-text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ position: 'relative', zIndex: 1, padding: '140px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '80px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 18px', borderRadius: '50px', background: 'var(--primary-glow-light)', border: '1px solid rgba(99,102,241,0.25)', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary-lighter)', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Features
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 900, marginBottom: '20px', letterSpacing: '-0.02em' }}>
              <WordReveal
                text="Everything you need for"
                style={{ color: 'var(--landing-text)' }}
              />{' '}
              <motion.span
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5, type: 'spring', stiffness: 200 }}
                style={{ display: 'inline-block', background: 'linear-gradient(135deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                recruitment.
              </motion.span>
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--landing-text-muted)', maxWidth: '580px', margin: '0 auto', lineHeight: 1.75 }}>
              Our platform combines cutting-edge AI with intuitive design to deliver a seamless interview experience for both candidates.
            </p>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
            {features.map((f, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.07 }}
                whileHover={{ y: -8, boxShadow: `0 24px 60px ${f.glow}` }}
                style={{
                  padding: '36px', borderRadius: '24px',
                  background: 'var(--landing-card-bg)',
                  border: '1px solid var(--landing-card-border)',
                  transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
                  backdropFilter: 'blur(12px)', position: 'relative', overflow: 'hidden'
                }}
              >
                {/* Glow corner */}
                <div style={{ position: 'absolute', top: 0, left: 0, width: '120px', height: '120px', background: `radial-gradient(circle at 0% 0%, ${f.glow} 0%, transparent 70%)`, pointerEvents: 'none' }} />
                <div style={{ width: '52px', height: '52px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '22px', color: f.color, background: `${f.glow}`, boxShadow: `0 0 20px ${f.glow}` }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '12px', color: 'var(--landing-text)', fontFamily: "'Space Grotesk', sans-serif" }}>{f.title}</h3>
                <p style={{ color: 'var(--landing-text-sub)', lineHeight: 1.7, fontSize: '0.94rem' }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ position: 'relative', zIndex: 1, padding: '140px 24px', background: 'linear-gradient(180deg, transparent 0%, rgba(99,102,241,0.04) 40%, rgba(6,182,212,0.03) 70%, transparent 100%)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} style={{ textAlign: 'center', marginBottom: '100px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 18px', borderRadius: '50px', background: 'var(--accent-glow)', border: '1px solid rgba(6,182,212,0.25)', fontSize: '0.82rem', fontWeight: 700, color: '#67e8f9', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              How it Works
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 900, marginBottom: '20px', letterSpacing: '-0.02em' }}>
              <WordReveal text="Simple to set up." style={{ color: 'var(--landing-text)' }} delay={0} />{' '}
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, duration: 0.55 }}
                style={{ display: 'inline-block', background: 'linear-gradient(135deg, #06b6d4, #6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                Impossible
              </motion.span>{' '}
              <WordReveal text="to ignore." style={{ color: 'var(--landing-text)' }} delay={0.6} />
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--landing-text-muted)', maxWidth: '560px', margin: '0 auto' }}>Transform your hiring workflow in four easy steps.</p>
          </motion.div>

          <div style={{ position: 'relative' }}>
            {/* Vertical line */}
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'linear-gradient(180deg, transparent 0%, rgba(99,102,241,0.5) 20%, rgba(6,182,212,0.5) 80%, transparent 100%)', transform: 'translateX(-50%)' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '72px' }}>
              {steps.map((step, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
                  {step.side === 'right' ? (
                    <>
                      <div />
                      <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.8 }}
                        style={{ position: 'relative', paddingLeft: '52px' }}
                      >
                        <div style={{
                          position: 'absolute', left: '-34px', top: '50%', transform: 'translateY(-50%)',
                          width: '56px', height: '56px', borderRadius: '50%',
                          background: `linear-gradient(135deg, ${step.accent}, #8b5cf6)`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.9rem', fontWeight: 900, color: 'var(--text-main)', zIndex: 1,
                          boxShadow: `0 0 24px ${step.accent}66`, fontFamily: "'Space Grotesk', sans-serif"
                        }}>{step.num}</div>
                        <div style={{ padding: '32px 36px', borderRadius: '22px', background: 'var(--landing-step-bg)', border: '1px solid var(--landing-card-border)', backdropFilter: 'blur(12px)' }}>
                          <h3 style={{ fontSize: '1.4rem', fontWeight: 900, marginBottom: '12px', color: 'var(--landing-text)', fontFamily: "'Space Grotesk', sans-serif" }}>{step.title}</h3>
                          <p style={{ fontSize: '0.97rem', color: 'var(--landing-text-sub)', lineHeight: 1.75 }}>{step.desc}</p>
                        </div>
                      </motion.div>
                    </>
                  ) : (
                    <>
                      <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.8 }}
                        style={{ position: 'relative', paddingRight: '52px', textAlign: 'right' }}
                      >
                        <div style={{
                          position: 'absolute', right: '-34px', top: '50%', transform: 'translateY(-50%)',
                          width: '56px', height: '56px', borderRadius: '50%',
                          background: `linear-gradient(135deg, ${step.accent}, #6366f1)`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.9rem', fontWeight: 900, color: 'var(--text-main)', zIndex: 1,
                          boxShadow: `0 0 24px ${step.accent}66`, fontFamily: "'Space Grotesk', sans-serif"
                        }}>{step.num}</div>
                        <div style={{ padding: '32px 36px', borderRadius: '22px', background: 'var(--landing-step-bg)', border: '1px solid var(--landing-card-border)', backdropFilter: 'blur(12px)' }}>
                          <h3 style={{ fontSize: '1.4rem', fontWeight: 900, marginBottom: '12px', color: 'var(--landing-text)', fontFamily: "'Space Grotesk', sans-serif" }}>{step.title}</h3>
                          <p style={{ fontSize: '0.97rem', color: 'var(--landing-text-sub)', lineHeight: 1.75 }}>{step.desc}</p>
                        </div>
                      </motion.div>
                      <div />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ position: 'relative', zIndex: 1, padding: '140px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.35fr', gap: '80px', alignItems: 'center' }}>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 16px', borderRadius: '50px', background: 'var(--primary-glow-light)', border: '1px solid rgba(99,102,241,0.25)', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary-lighter)', marginBottom: '24px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Get In Touch
              </div>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 900, marginBottom: '20px', letterSpacing: '-0.02em' }}>
                <WordReveal text="Let's start a" style={{ color: 'var(--landing-text)' }} />{' '}
                <motion.span
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.55 }}
                  style={{ display: 'inline-block', background: 'linear-gradient(135deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                >
                  conversation.
                </motion.span>
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--landing-text-sub)', lineHeight: 1.75, marginBottom: '48px' }}>
                Have questions about our AI platform? Our team is here to help you scale your hiring process with intelligence and speed.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
                {[
                  { icon: <Globe size={20} />, title: 'Global Headquarters', sub: 'Bengaluru, KA, India' },
                  { icon: <Sparkles size={20} />, title: 'General Inquiries', sub: 'hello@frontier.ai' }
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--primary-glow-light)', border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-lighter)', flexShrink: 0 }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--landing-text)', fontSize: '0.97rem' }}>{item.title}</div>
                      <div style={{ color: 'var(--landing-text-muted)', fontSize: '0.9rem', marginTop: '2px' }}>{item.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{
                background: 'var(--landing-contact-box-bg)', padding: '52px',
                borderRadius: '32px', border: '1px solid var(--landing-card-border)',
                backdropFilter: 'blur(20px)', boxShadow: '0 40px 80px rgba(0,0,0,0.4)'
              }}
            >
              <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--landing-text-sub)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>First Name</label>
                    <input type="text" placeholder="John" style={{ ...inputStyle, background: 'var(--landing-input-bg)', border: '1px solid var(--landing-input-border)', color: 'var(--landing-input-color)' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--landing-text-sub)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Last Name</label>
                    <input type="text" placeholder="Doe" style={{ ...inputStyle, background: 'var(--landing-input-bg)', border: '1px solid var(--landing-input-border)', color: 'var(--landing-input-color)' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--landing-text-sub)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Work Email</label>
                  <input type="email" placeholder="john@company.com" style={{ ...inputStyle, background: 'var(--landing-input-bg)', border: '1px solid var(--landing-input-border)', color: 'var(--landing-input-color)' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--landing-text-sub)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Message</label>
                  <textarea rows="5" placeholder="How can we help your team?" style={{ ...inputStyle, background: 'var(--landing-input-bg)', border: '1px solid var(--landing-input-border)', color: 'var(--landing-input-color)', resize: 'none' }}></textarea>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 0 36px rgba(99,102,241,0.5)' }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    padding: '18px', borderRadius: '14px',
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    color: 'var(--text-main)', border: 'none', fontWeight: 800,
                    fontSize: '1rem', cursor: 'pointer', marginTop: '8px',
                    boxShadow: '0 0 24px rgba(99,102,241,0.3)', transition: 'box-shadow 0.3s'
                  }}
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ position: 'relative', zIndex: 1, padding: '80px 24px 48px', borderTop: '1px solid var(--landing-footer-border)', background: 'var(--landing-footer-bg)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '9px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)' }}>
                <Bot size={18} />
              </div>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.4rem', fontWeight: 900, color: 'var(--landing-text)' }}>Frontier</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '80px' }}>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: '0.8rem', marginBottom: '20px', color: 'var(--landing-footer-color)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Product</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.92rem', color: 'var(--landing-footer-link)' }}>
                {[
                  { label: 'How it works', action: () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }) },
                  { label: 'Features', action: () => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }) },
                  { label: 'Contact Us', action: () => navigate('/contact') }
                ].map(link => (
                  <span key={link.label} onClick={link.action} style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                   onMouseEnter={e => e.currentTarget.style.color = 'var(--landing-text)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--landing-footer-link)'}
                  >{link.label}</span>
                ))}
              </div>
            </div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: '0.8rem', marginBottom: '20px', color: 'var(--landing-footer-color)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Company</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '0.92rem', color: 'var(--landing-footer-link)' }}>
                {[{ label: 'About Us' }, { label: 'Contact' }].map(link => (
                  <span key={link.label} onClick={() => navigate('/contact')} style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                   onMouseEnter={e => e.currentTarget.style.color = 'var(--landing-text)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--landing-footer-link)'}
                  >{link.label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ maxWidth: '1200px', margin: '48px auto 0', paddingTop: '32px', borderTop: '1px solid var(--landing-footer-border)', display: 'flex', justifyContent: 'space-between', color: 'var(--landing-footer-color)', fontSize: '0.85rem' }}>
          <span>© 2026 Frontier. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '32px' }}>
            <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }}>Terms of Service</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Landing;
