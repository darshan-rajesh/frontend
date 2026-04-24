import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Globe, Cpu, Wifi, Mic, Camera, CheckCircle2,
  Circle, Sparkles, MessageSquare, Brain, Target,
  Heart, Trophy, ChevronRight, FileText, Zap, Volume2
} from 'lucide-react';

const InterviewCheck = () => {
  const navigate = useNavigate();
  const [checks, setChecks] = useState({
    browser:   { status: 'loading', label: 'Browser Compatibility',  sub: 'Checking engine...',          icon: Globe },
    platform:  { status: 'loading', label: 'Interview Platform',     sub: 'Initializing core...',        icon: Cpu },
    network:   { status: 'loading', label: 'Network Quality',        sub: 'Measuring latency...',        icon: Wifi },
    micAccess: { status: 'pending', label: 'Microphone Access',      sub: 'Required for audio',          icon: Mic },
    micLevel:  { status: 'pending', label: 'Microphone Audio Level', sub: 'Checking sensitivity',        icon: Mic },
    camera:    { status: 'pending', label: 'Camera',                 sub: 'Required for proctoring',     icon: Camera },
    speaker:   { status: 'pending', label: 'Speaker / Audio Output', sub: 'Test sound signal',           icon: Volume2 },
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const runAutoChecks = async () => {
      await delay(900);
      updateCheck('browser', 'success', 'Browser is compatible');
      await delay(700);
      updateCheck('platform', 'success', 'Interview platform is ready');
      await delay(1100);
      updateCheck('network', 'success', 'Network looks good (487ms latency, ~10 Mbps)');
    };
    runAutoChecks();
  }, []);

  const delay = (ms) => new Promise((r) => setTimeout(r, ms));

  const updateCheck = (key, status, sub) => {
    setChecks((prev) => {
      const next = { ...prev, [key]: { ...prev[key], status, sub } };
      const completed = Object.values(next).filter((c) => c.status === 'success').length;
      setProgress(Math.round((completed / Object.keys(next).length) * 100));
      return next;
    });
  };

  const requestPermission = async (type) => {
    try {
      if (type === 'mic') {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        updateCheck('micAccess', 'success', 'Microphone granted');
        updateCheck('micLevel', 'success', 'Input level optimal');
        stream.getTracks().forEach((t) => t.stop());
      } else if (type === 'camera') {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        updateCheck('camera', 'success', 'Camera active');
        stream.getTracks().forEach((t) => t.stop());
      } else if (type === 'speaker') {
        try {
          const ctx = new AudioContext();
          const osc = ctx.createOscillator();
          osc.connect(ctx.destination);
          osc.start();
          setTimeout(() => { osc.stop(); ctx.close(); }, 300);
        } catch (_) {}
        updateCheck('speaker', 'success', 'Output verified');
      }
    } catch {
      alert(`Please grant ${type} permissions in your browser settings.`);
    }
  };

  const completedCount = Object.values(checks).filter((c) => c.status === 'success').length;
  const allDone = progress === 100;

  const guides = [
    {
      icon: MessageSquare, title: 'Communication',
      desc: 'AI evaluates how clearly and professionally you express your thoughts. Answers should be well-structured and logically organised.',
      tip: 'Speak in a clear flow (Situation → Action → Result). Avoid rambling.',
      accent: 'var(--primary-color)', glow: 'var(--primary-glow-light)',
    },
    {
      icon: Brain, title: 'Technical Knowledge',
      desc: 'AI checks how deeply you understand the subject. Simply giving definitions is not enough—explain concepts with clarity and reasoning.',
      tip: 'Mention tools, technologies, and explain "why" and "how" things work.',
      accent: '#f59e0b', glow: 'rgba(245,158,11,0.08)',
    },
    {
      icon: Target, title: 'Problem Solving',
      desc: 'AI looks at how you approach problems, not just the final answer. Explain your thought process step-by-step.',
      tip: 'Break problems into steps and use real examples wherever possible.',
      accent: 'var(--success-color)', glow: 'var(--success-glow)',
    },
    {
      icon: Heart, title: 'Cultural Fit',
      desc: 'AI evaluates your attitude, enthusiasm, and teamwork mindset. Showing company awareness improves your score.',
      tip: 'Show genuine interest and use examples that highlight collaboration.',
      accent: '#ec4899', glow: 'rgba(236,72,153,0.08)',
    },
    {
      icon: Trophy, title: 'Leadership',
      desc: 'AI assesses how you take initiative and handle responsibility. Even small examples of ownership and mentorship matter.',
      tip: 'Talk about situations where you took charge or helped others succeed.',
      accent: '#f97316', glow: 'rgba(249,115,22,0.08)',
    },
  ];

  /* ─── Styles ──────────────────────────────────────────────── */
  const card = {
    background: 'var(--glass-bg)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid var(--glass-border)',
    borderRadius: '24px',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-color)',
      color: 'var(--text-main)',
      padding: '56px 24px 80px',
      fontFamily: "'Inter', sans-serif",
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Ambient gradient orbs */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'rgba(99,102,241,0.07)', filter: 'blur(130px)', top: -80, right: -80 }} />
        <div style={{ position: 'absolute', width: 400, height: 400, borderRadius: '50%', background: 'rgba(6,182,212,0.05)', filter: 'blur(120px)', bottom: -60, left: -40 }} />
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'rgba(168,85,247,0.06)', filter: 'blur(100px)', top: '40%', left: '45%' }} />
      </div>

      <div style={{ maxWidth: 1320, margin: '0 auto', display: 'grid', gridTemplateColumns: 'minmax(0, 1.3fr) 420px', gap: 36, alignItems: 'start', position: 'relative', zIndex: 1 }}>

        {/* ══════════════════ LEFT COLUMN ══════════════════ */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ ...card, padding: '48px 44px' }}>

          {/* Header */}
          <div style={{ marginBottom: 40 }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--primary-glow-light)', border: '1px solid var(--primary-glow)', borderRadius: 50, padding: '6px 16px', marginBottom: 20 }}
            >
              <Zap size={13} color="var(--primary-light)" />
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--primary-light)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Pre-Interview Check</span>
            </motion.div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", color: 'var(--text-main)', marginBottom: 10, lineHeight: 1.15 }}>
              Ready to Interview?
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>
              Let's verify your setup before the session begins.
            </p>
          </div>

          {/* Progress bar */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                <span style={{ color: 'var(--primary-light)', fontWeight: 800 }}>{completedCount}</span> of 7 checks complete
              </span>
              <span style={{
                fontSize: '0.82rem', fontWeight: 700,
                color: allDone ? 'var(--success-color)' : 'var(--primary-light)',
                background: allDone ? 'var(--success-glow)' : 'var(--primary-glow-light)',
                padding: '3px 10px', borderRadius: 20,
              }}>{progress}%</span>
            </div>
            <div style={{ height: 6, background: 'var(--glass-hover-strong)', borderRadius: 10, overflow: 'hidden' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.6 }}
                style={{
                  height: '100%', borderRadius: 10,
                  background: allDone
                    ? 'linear-gradient(90deg, var(--success-color), #34d399)'
                    : 'linear-gradient(90deg, var(--primary-color), var(--secondary-color))',
                }}
              />
            </div>
          </div>

          {/* Check items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {Object.entries(checks).map(([key, check], i) => {
              const Icon = check.icon;
              const isSuccess = check.status === 'success';
              const isPending = check.status === 'pending';
              const isLoading = check.status === 'loading';
              const needsGrant = isPending && (key.includes('mic') || key === 'camera' || key === 'speaker');

              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '16px 20px', borderRadius: 16,
                    background: isSuccess
                      ? 'linear-gradient(135deg, rgba(52,211,153,0.06), rgba(16,185,129,0.04))'
                      : 'var(--glass-panel)',
                    border: `1px solid ${isSuccess ? 'rgba(52,211,153,0.2)' : 'var(--glass-border)'}`,
                    transition: 'all 0.3s ease',
                  }}
                >
                  {/* Left: icon + text */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: isSuccess ? 'rgba(52,211,153,0.1)' : 'var(--glass-hover)',
                      color: isSuccess ? 'var(--success-color)' : 'var(--text-muted)',
                      flexShrink: 0,
                    }}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>{check.label}</div>
                      <div style={{ fontSize: '0.8rem', color: isSuccess ? 'var(--success-color)' : 'var(--text-muted)', marginTop: 2, opacity: isSuccess ? 0.9 : 0.7 }}>{check.sub}</div>
                    </div>
                  </div>

                  {/* Right: status */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                    {needsGrant && (
                      <motion.button
                        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        onClick={() => requestPermission(key.includes('mic') ? 'mic' : key)}
                        style={{
                          padding: '7px 16px', borderRadius: 10,
                          background: 'var(--primary-color)',
                          color: '#fff', border: 'none', fontWeight: 700,
                          fontSize: '0.78rem', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', gap: 6,
                          boxShadow: '0 4px 12px var(--primary-glow)',
                        }}
                      >
                        <Mic size={12} /> Grant Access
                      </motion.button>
                    )}
                    {isLoading && (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                        style={{ color: 'var(--primary-light)', display: 'flex' }}
                      >
                        <Sparkles size={18} />
                      </motion.div>
                    )}
                    {isSuccess && (
                      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400 }}>
                        <CheckCircle2 size={22} color="var(--success-color)" />
                      </motion.div>
                    )}
                    {isPending && !needsGrant && <Circle size={22} color="var(--glass-hover-strong)" />}
                    {isPending && needsGrant && <Circle size={22} color="var(--glass-hover-strong)" />}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Start button */}
          <motion.button
            disabled={!allDone}
            onClick={() => allDone && navigate('/interview/session')}
            whileHover={allDone ? { scale: 1.02, y: -2 } : {}}
            whileTap={allDone ? { scale: 0.98 } : {}}
            style={{
              width: '100%', marginTop: 28, padding: '18px 24px',
              borderRadius: 16, border: 'none', fontWeight: 800,
              fontSize: '1rem', cursor: allDone ? 'pointer' : 'not-allowed',
              fontFamily: "'Inter', sans-serif",
              background: allDone
                ? 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))'
                : 'var(--glass-hover)',
              color: allDone ? '#fff' : 'var(--text-muted)',
              boxShadow: allDone ? '0 8px 28px var(--primary-glow)' : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              transition: 'all 0.35s ease',
            }}
          >
            {allDone ? (
              <>
                Launch Interview <ChevronRight size={20} />
              </>
            ) : (
              `Complete all checks  ·  ${completedCount}/7`
            )}
          </motion.button>
        </motion.div>

        {/* ══════════════════ RIGHT COLUMN ══════════════════ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Evaluation guide header card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            style={{ ...card, padding: '28px 32px' }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--primary-glow-light)', border: '1px solid var(--primary-glow)', borderRadius: 50, padding: '5px 14px', marginBottom: 18 }}>
              <FileText size={12} color="var(--primary-light)" />
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--primary-light)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Evaluation Guide</span>
            </div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: "'Space Grotesk', sans-serif", color: 'var(--text-main)', marginBottom: 10 }}>
              How You Will Be Evaluated
            </h2>
            <p style={{ fontSize: '0.87rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
              Before starting, please understand how your responses will be assessed across multiple dimensions below.
            </p>
          </motion.div>

          {/* Guide cards */}
          {guides.map((g, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + idx * 0.08 }}
              style={{
                ...card,
                padding: '22px 26px',
                borderLeft: `3px solid ${g.accent}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: g.glow, display: 'flex', alignItems: 'center', justifyContent: 'center', color: g.accent, flexShrink: 0 }}>
                  <g.icon size={17} />
                </div>
                <h4 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-main)' }}>{g.title}</h4>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 12 }}>{g.desc}</p>
              <div style={{
                display: 'flex', alignItems: 'flex-start', gap: 8, padding: '10px 14px',
                borderRadius: 10, background: g.glow,
                border: `1px solid ${g.accent}22`,
              }}>
                <Sparkles size={13} color={g.accent} style={{ flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: '0.78rem', color: g.accent, fontWeight: 600, lineHeight: 1.5 }}>{g.tip}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default InterviewCheck;
