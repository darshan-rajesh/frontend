import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft, FileText, Upload, Briefcase,
  Building2, Layers, ShieldCheck, UserCircle2,
} from 'lucide-react';

/* ─── Reusable field card ──────────────────────────────────── */
const FieldCard = ({ icon: Icon, title, delay = 0, children }) => (
  <motion.div
    initial={{ y: 14, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay, duration: 0.4 }}
    style={{
      background: 'var(--glass-bg)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRadius: 20,
      border: '1px solid var(--glass-border)',
      padding: '22px 26px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{
        background: 'var(--primary-glow-light)',
        padding: 10, borderRadius: 12,
        color: 'var(--primary-light)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon size={18} />
      </div>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>
        {title}
      </h3>
    </div>
    {children}
  </motion.div>
);

/* ─── Shared input style ───────────────────────────────────── */
const inputSx = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: 12,
  border: '1px solid var(--glass-border)',
  background: 'var(--glass-panel)',
  outline: 'none',
  color: 'var(--text-main)',
  fontSize: '0.93rem',
  fontFamily: 'inherit',
  boxSizing: 'border-box',
};

/* ═══════════════════════════════════════════════════════════ */
const AssessmentSetup = () => {
  const navigate = useNavigate();

  const [role, setRole]                 = useState('');
  const [companyName, setCompanyName]   = useState('');
  const [interviewRound, setInterviewRound] = useState('1');
  const [jdText, setJdText]             = useState('');
  const [cvFile, setCvFile]             = useState(null);
  const [isConfirmed, setIsConfirmed]   = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!role || !jdText || !cvFile || !companyName || !isConfirmed) {
      alert('Please fill in all fields, upload your CV, and confirm the settings.');
      return;
    }
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('role', role);
    formData.append('jd_text', jdText);
    formData.append('cv_file', cvFile);
    formData.append('company_name', companyName);
    formData.append('interview_round', interviewRound);

    try {
      const res  = await fetch('/api/assessment/submit', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) navigate('/interview/check');
      else alert('Submission failed. Please try again.');
    } catch {
      alert('Error submitting assessment setup.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-color)',
      color: 'var(--text-main)',
      fontFamily: "'Inter', sans-serif",
      padding: '44px 24px 80px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Ambient orbs */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 560, height: 560, borderRadius: '50%', background: 'rgba(99,102,241,0.08)', filter: 'blur(130px)', top: -100, right: -100 }} />
        <div style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', background: 'rgba(6,182,212,0.06)', filter: 'blur(120px)', bottom: -80, left: -60 }} />
      </div>

      <div style={{ maxWidth: 960, margin: '0 auto', position: 'relative', zIndex: 1 }}>

        {/* ── Page header ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 40 }}>
          <motion.button
            whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
            onClick={() => navigate('/dashboard')}
            style={{
              padding: 11, borderRadius: 13,
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              cursor: 'pointer', color: 'var(--text-muted)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(12px)', flexShrink: 0,
            }}
          >
            <ChevronLeft size={22} />
          </motion.button>
          <div>
            <h1 style={{
              fontSize: '1.95rem', fontWeight: 800,
              fontFamily: "'Space Grotesk', sans-serif",
              color: 'var(--text-main)', margin: 0, lineHeight: 1.2,
            }}>
              Assessment Setup
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
              Configure your interview environment
            </p>
          </div>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

          {/* Row 1 — Role | Company Name | Interview Round  (3 equal columns) */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>

            <FieldCard icon={UserCircle2} title="Target Role" delay={0}>
              <input
                type="text"
                required
                placeholder="e.g. Software Engineer, PM..."
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={inputSx}
              />
            </FieldCard>

            <FieldCard icon={Building2} title="Company Name" delay={0.07}>
              <input
                type="text"
                required
                placeholder="e.g. Google, Stripe..."
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                style={inputSx}
              />
            </FieldCard>

            <FieldCard icon={Layers} title="Interview Round" delay={0.14}>
              <select
                value={interviewRound}
                onChange={(e) => setInterviewRound(e.target.value)}
                style={{ ...inputSx, cursor: 'pointer', appearance: 'none' }}
              >
                <option value="1"  style={{ color: '#000' }}>Round 1 — Initial Screening</option>
                <option value="2"  style={{ color: '#000' }}>Round 2 — Technical Deep Dive</option>
                <option value="3"  style={{ color: '#000' }}>Round 3 — Final / Behavioral</option>
                <option value="all" style={{ color: '#000' }}>All Rounds — Complete Session</option>
              </select>
            </FieldCard>
          </div>

          {/* Row 2 — JD textarea (wider) | CV upload + confirm + submit */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 20, alignItems: 'stretch' }}>

            {/* Job Description */}
            <motion.div
              initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}
              style={{
                background: 'var(--glass-bg)', backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderRadius: 20, border: '1px solid var(--glass-border)',
                padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ background: 'var(--primary-glow-light)', padding: 10, borderRadius: 12, color: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Briefcase size={18} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>Job Description (JD)</h3>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, marginTop: 2 }}>Paste the full JD of the role you are targeting</p>
                </div>
              </div>
              <textarea
                required
                placeholder="Paste Job Description here..."
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                style={{
                  ...inputSx,
                  height: 300,
                  resize: 'none',
                  border: '1px solid var(--glass-border)',
                  background: 'var(--glass-panel)',
                  lineHeight: 1.6,
                }}
              />
            </motion.div>

            {/* Right column: CV upload + confirm + submit stacked */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

              {/* CV Upload */}
              <motion.div
                initial={{ x: 16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.25 }}
                style={{
                  background: 'var(--glass-bg)', backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  borderRadius: 20, border: '1px solid var(--glass-border)',
                  padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: 14,
                  flex: 1,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ background: 'var(--primary-glow-light)', padding: 10, borderRadius: 12, color: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <FileText size={18} />
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', margin: 0 }}>Upload Resume (CV)</h3>
                </div>

                <div
                  onClick={() => document.getElementById('cv-input').click()}
                  style={{
                    border: `2px dashed ${cvFile ? 'var(--primary-light)' : 'var(--glass-border)'}`,
                    borderRadius: 16, padding: '36px 20px', textAlign: 'center',
                    background: cvFile ? 'var(--primary-glow-light)' : 'var(--glass-panel)',
                    cursor: 'pointer', transition: 'all 0.25s',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
                  }}
                >
                  <input type="file" id="cv-input" hidden accept=".pdf,.doc,.docx" onChange={(e) => setCvFile(e.target.files[0])} />
                  <Upload size={30} color={cvFile ? 'var(--primary-light)' : 'var(--text-muted)'} />
                  <div style={{ fontWeight: 600, fontSize: '0.95rem', color: cvFile ? 'var(--primary-lighter)' : 'var(--text-muted)' }}>
                    {cvFile ? cvFile.name : 'Click to choose file'}
                  </div>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>Supported: PDF, DOC, DOCX</p>
                </div>
              </motion.div>

              {/* Confirm checkbox */}
              <motion.label
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}
                whileHover={{ scale: 1.01 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '15px 18px',
                  background: 'var(--glass-bg)',
                  border: `1px solid ${isConfirmed ? 'var(--success-color)' : 'var(--glass-border)'}`,
                  borderRadius: 14, cursor: 'pointer', transition: 'all 0.25s',
                }}
              >
                <input
                  type="checkbox"
                  checked={isConfirmed}
                  onChange={(e) => setIsConfirmed(e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: 'var(--success-color)', cursor: 'pointer', flexShrink: 0 }}
                />
                <ShieldCheck size={17} color={isConfirmed ? 'var(--success-color)' : 'var(--text-muted)'} style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.88rem', color: isConfirmed ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: 500, lineHeight: 1.4 }}>
                  I confirm the environment settings and constraints.
                </span>
              </motion.label>

              {/* Submit button */}
              <motion.button
                initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.38 }}
                whileHover={isConfirmed ? { scale: 1.02, boxShadow: '0 14px 36px rgba(99,102,241,0.45)' } : {}}
                whileTap={isConfirmed ? { scale: 0.98 } : {}}
                type="submit"
                disabled={isSubmitting || !isConfirmed}
                style={{
                  width: '100%', padding: '17px 24px', borderRadius: 14,
                  background: isConfirmed
                    ? 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))'
                    : 'var(--glass-hover)',
                  color: isConfirmed ? '#fff' : 'var(--text-muted)',
                  border: 'none', fontWeight: 800, fontSize: '1rem',
                  cursor: isConfirmed ? 'pointer' : 'not-allowed',
                  boxShadow: isConfirmed ? '0 8px 24px var(--primary-glow)' : 'none',
                  opacity: isSubmitting ? 0.7 : 1,
                  fontFamily: 'inherit', transition: 'all 0.3s ease',
                  letterSpacing: '0.01em',
                }}
              >
                {isSubmitting ? 'Starting Interview...' : 'Proceed to Interview Check →'}
              </motion.button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssessmentSetup;
