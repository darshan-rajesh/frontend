import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Coins, CheckCircle, Award, Play, FileText, LayoutDashboard, ClipboardList, Activity, PenTool, Menu, ChevronLeft, ChevronRight, ShieldCheck, Users, UserPlus, Search, Trophy, TrendingUp, Bot, Sparkles, Clock, MoreVertical, X, User, Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeContext';
import AtsResumeScorer from './AtsResumeScorer';

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const role = location.state?.role || 'student';

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [interviewType, setInterviewType] = useState(null);
  const [enrollMethod, setEnrollMethod] = useState(null);
  const [isEnrollDropdownOpen, setIsEnrollDropdownOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const [students, setStudents] = useState([]);
  const [enrollForm, setEnrollForm] = useState({ name: '', email: '', credits: '5' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (role === 'admin') fetchStudents();
  }, [role]);

  const fetchStudents = async () => {
    try {
      const resp = await fetch('/api/students');
      const data = await resp.json();
      setStudents(data);
    } catch (err) {
      console.error("Failed to fetch students:", err);
    }
  };

  const handleEnroll = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const resp = await fetch('/api/students/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: enrollForm.name, email: enrollForm.email, credits: `${enrollForm.credits}/10` })
      });
      const data = await resp.json();
      if (data.success) {
        setEnrollForm({ name: '', email: '', credits: '5' });
        fetchStudents();
        setEnrollMethod(null);
      }
    } catch (err) {
      alert("Enrollment failed. Backend error.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => navigate('/');

  const navItems = role === 'admin' ? [
    { icon: LayoutDashboard, label: 'Admin Panel', id: 'dashboard' },
    { icon: Users, label: 'Student Registry', path: '/registry', id: 'registry' },
    { icon: Trophy, label: 'Leaderboard', id: 'leaderboard' },
    { icon: ClipboardList, label: 'Detailed Reports', id: 'all-results' },
  ] : [
    { icon: User, label: 'Student Profile', id: 'profile', path: '/profile' },
    { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
    { icon: ClipboardList, label: 'View My Results', id: 'results' },
    { icon: Activity, label: 'ATS Resume Score', id: 'ats' },
    { icon: PenTool, label: 'Resume Builder', id: 'resume' },
  ];

  const statCards = role === 'admin' ? [
    { label: 'Total Enrolled Students', value: students.length, icon: Users, color: 'var(--primary-light)', bg: 'var(--primary-glow-light)' },
    { label: 'Total Interviews Conducted', value: '1,284', icon: TrendingUp, color: 'var(--accent-light)', bg: 'var(--accent-glow)' },
    { label: 'Platform Avg. Score', value: '82%', icon: Award, color: 'var(--success-color)', bg: 'var(--success-glow)' },
  ] : [
    { label: 'Available Credits', value: '5', icon: Coins, color: 'var(--secondary-color)', bg: 'rgba(139,92,246,0.1)' },
    { label: 'Completed Interviews', value: '12', icon: CheckCircle, color: 'var(--accent-light)', bg: 'var(--accent-glow)' },
    { label: 'Average Performance', value: '88%', icon: Award, color: 'var(--success-color)', bg: 'var(--success-glow)' },
  ];

  // Shared Styles
  const glassPanel = { background: 'var(--glass-panel)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px' };
  const inputStyle = { width: '100%', padding: '12px 14px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', background: 'var(--glass-bg)', outline: 'none', color: 'var(--text-main)', transition: 'all 0.3s ease', fontSize: '0.9rem' };

  // Framer Motion Variants
  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-color)', overflow: 'hidden', fontFamily: "'Inter', sans-serif" }}>

      {/* Background Orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '-10%', left: '-5%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(60px)' }} />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.12, 0.08] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }} style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(80px)' }} />
      </div>

      {/* Modern Sidebar */}
      <motion.nav
        animate={{ width: isSidebarOpen ? '280px' : '88px' }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{
          background: 'var(--sidebar-bg)', backdropFilter: 'blur(20px)', borderRight: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 20, boxShadow: '4px 0 24px rgba(0,0,0,0.2)'
        }}
      >
        <div style={{ height: '88px', display: 'flex', alignItems: 'center', justifyContent: isSidebarOpen ? 'space-between' : 'center', padding: isSidebarOpen ? '0 24px' : '0', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          {isSidebarOpen && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => navigate('/')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '12px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', boxShadow: '0 4px 12px rgba(99,102,241,0.4)' }}>
                <Bot size={20} />
              </div>
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.3rem', fontWeight: 900, color: 'var(--text-main)', letterSpacing: '0.5px' }}>Frontier</span>
            </motion.div>
          )}
          <motion.button
            whileHover={{ scale: 1.1, background: 'var(--glass-hover-strong)' }} whileTap={{ scale: 0.9 }}
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            style={{
              background: 'transparent', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', width: '40px', height: '40px', borderRadius: '12px'
            }}
          >
            {isSidebarOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>

        <div style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, overflowY: 'auto' }}>
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => {
                  if (item.path) navigate(item.path, { state: { role } });
                  else setActiveTab(item.id);
                }}
                whileHover={{ x: isActive ? 0 : 4 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px',
                  background: isActive ? 'transparent' : 'transparent',
                  color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                  border: 'none', borderRadius: '14px', cursor: 'pointer', fontWeight: isActive ? 700 : 500,
                  justifyContent: isSidebarOpen ? 'flex-start' : 'center',
                  outline: 'none', position: 'relative', overflow: 'hidden'
                }}
              >
                {isActive && (
                  <motion.div layoutId="activeTabIndicator" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(99,102,241,0.15), rgba(99,102,241,0.05))', borderLeft: '4px solid #6366f1', borderRadius: '14px', zIndex: 0 }} />
                )}
                <div style={{ zIndex: 1, display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <item.icon size={20} style={{ color: isActive ? 'var(--primary-light)' : 'inherit' }} />
                  {isSidebarOpen && <span style={{ fontSize: '0.95rem' }}>{item.label}</span>}
                </div>
              </motion.button>
            )
          })}
        </div>

        <div style={{ padding: '24px 16px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <motion.button
            whileHover={{ background: 'var(--danger-glow)', color: 'var(--danger-color)', x: 4 }}
            onClick={() => navigate('/')}
            style={{
              display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px',
              background: 'transparent', color: 'var(--text-muted)', width: '100%',
              border: 'none', borderRadius: '14px', cursor: 'pointer', fontWeight: 600,
              justifyContent: isSidebarOpen ? 'flex-start' : 'center', transition: 'colors 0.3s'
            }}
          >
            <LogOut size={20} />
            {isSidebarOpen && <span style={{ fontSize: '0.95rem' }}>Disconnect</span>}
          </motion.button>
        </div>
      </motion.nav>

      {/* Main Studio Area */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '48px', position: 'relative', zIndex: 10 }}>
        <motion.div
          variants={containerVariants} initial="hidden" animate="visible"
          style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}
        >

          {/* Header Banner */}
          <motion.div variants={itemVariants} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', background: 'var(--glass-panel)', padding: '32px 40px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '40%', background: 'linear-gradient(90deg, rgba(0,0,0,0), rgba(99,102,241,0.05))', pointerEvents: 'none' }} />
            <div style={{ zIndex: 1 }}>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--primary-glow-light)', padding: '6px 14px', borderRadius: '50px', marginBottom: '16px', border: '1px solid rgba(99,102,241,0.2)' }}>
                <Sparkles size={14} color="#818cf8" />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-light)', textTransform: 'uppercase', letterSpacing: '1.5px' }}>{role === 'admin' ? 'Administration Area' : 'Candidate Portal'}</span>
              </motion.div>
              <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: 'var(--text-main)', margin: 0, fontFamily: "'Space Grotesk', sans-serif", lineHeight: 1.1 }}>
                Welcome back, <br />
                <span style={{ background: 'linear-gradient(135deg, #a5b4fc, #c084fc, #67e8f9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {role === 'admin' ? 'Admin Team' : 'Alex Mercer'}
                </span>
              </h1>
            </div>

            <div style={{ zIndex: 1, display: 'flex', alignItems: 'center', gap: '16px' }}>
              <motion.button 
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                style={{ width: '48px', height: '48px', borderRadius: '20px', background: 'var(--card-bg)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', cursor: 'pointer', backdropFilter: 'blur(12px)' }}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>
              
              <motion.div style={{ display: 'flex', alignItems: 'center', background: 'var(--card-bg)', padding: '6px', borderRadius: '20px', border: '1px solid var(--glass-border)', backdropFilter: 'blur(12px)' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'linear-gradient(135deg, #3730a3, #4c1d95)', color: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.2)' }}>
                  {role === 'admin' ? <ShieldCheck size={24} /> : 'AM'}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Animated Stat Cards */}
          {activeTab === 'dashboard' && (
            <motion.div variants={containerVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
              {statCards.map((stat, i) => (
                <motion.div
                  key={i} variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02, boxShadow: `0 20px 40px -10px ${stat.color}30` }}
                  style={{ ...glassPanel, padding: '32px', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
                >
                  <div style={{ position: 'absolute', top: 0, right: 0, width: '150px', height: '150px', background: `radial-gradient(circle, ${stat.color}20 0%, rgba(0,0,0,0) 70%)`, filter: 'blur(20px)', borderRadius: '50%', transform: 'translate(30%, -30%)' }} />
                  <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                    <div style={{ background: stat.bg, padding: '16px', borderRadius: '18px', color: stat.color, boxShadow: `0 8px 24px ${stat.color}20` }}>
                      <stat.icon size={26} />
                    </div>
                    <motion.button whileHover={{ scale: 1.1 }} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted-heavy)', cursor: 'pointer' }}><MoreVertical size={20} /></motion.button>
                  </div>
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1, marginBottom: '8px', fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-muted)' }}>{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {role === 'admin' ? (
            <div style={{ marginTop: '32px' }}>
              {activeTab === 'dashboard' && (
                <div style={{ display: 'grid', gap: '32px' }}>

                  <motion.div variants={itemVariants} style={{ ...glassPanel, padding: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)' }}>Recent Student Activity</h3>
                      <button onClick={() => navigate('/registry')} style={{ background: 'transparent', border: 'none', color: 'var(--primary-color)', fontWeight: 600, cursor: 'pointer' }}>View Full Registry →</button>
                    </div>
                    <div style={{ overflowX: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 8px', textAlign: 'left' }}>
                        <thead>
                          <tr>
                            <th style={{ padding: '0 16px 8px', color: 'var(--text-muted-heavy)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase' }}>Candidate</th>
                            <th style={{ padding: '0 16px 8px', color: 'var(--text-muted-heavy)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase' }}>Latest Score</th>
                            <th style={{ padding: '0 16px 8px', color: 'var(--text-muted-heavy)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase' }}>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {students.slice(0, 5).map((student, i) => (
                            <motion.tr key={i} whileHover={{ backgroundColor: 'var(--glass-hover-strong)' }}>
                              <td style={{ background: 'var(--glass-panel)', padding: '16px', borderRadius: '12px 0 0 12px' }}>
                                <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{student.name}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{student.email}</div>
                              </td>
                              <td style={{ background: 'var(--glass-panel)', padding: '16px' }}>
                                <span style={{ color: 'var(--success-color)', fontWeight: 'bold' }}>{student.score}</span>
                              </td>
                              <td style={{ background: 'var(--glass-panel)', padding: '16px', borderRadius: '0 12px 12px 0' }}>
                                <span style={{ padding: '4px 8px', background: 'var(--primary-glow-light)', color: 'var(--primary-light)', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600 }}>Active</span>
                              </td>
                            </motion.tr>
                          ))}
                          {students.length === 0 && (
                            <tr><td colSpan="3" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>No candidates registered yet.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                </div>
              )}

              {activeTab === 'leaderboard' && (
                <motion.div variants={itemVariants} style={{ ...glassPanel, padding: '60px', textAlign: 'center' }}>
                  <Trophy size={48} color="var(--accent-color)" style={{ marginBottom: '24px' }} />
                  <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>Global Leaderboard</h2>
                  <p style={{ color: 'var(--text-muted-heavy)' }}>Coming Soon. Student rankings will appear here.</p>
                </motion.div>
              )}

              {activeTab === 'all-results' && (
                <motion.div variants={itemVariants} style={{ ...glassPanel, padding: '60px', textAlign: 'center' }}>
                  <ClipboardList size={48} color="var(--primary-color)" style={{ marginBottom: '24px' }} />
                  <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>Detailed Reports</h2>
                  <p style={{ color: 'var(--text-muted-heavy)' }}>System aggregates and performance metrics will appear here.</p>
                </motion.div>
              )}
            </div>
          ) : (
            /* Immersive Student Experience */
            <div style={{ marginTop: '20px' }}>
              {activeTab === 'dashboard' && (
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1.5fr) minmax(300px, 1fr)', gap: '32px' }}>
                  {/* Interactive Assessment Launcher */}
                  <motion.div variants={itemVariants} style={{ ...glassPanel, padding: '40px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: -100, right: -100, width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(40px)', zIndex: 0 }} />
                    <div style={{ position: 'relative', zIndex: 1, marginBottom: '40px' }}>
                      <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '12px', fontFamily: "'Space Grotesk', sans-serif" }}>Interview session</h2>
                      <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6 }}>Our AI adapts to your chosen domain. Select your target path below to configure the conversational model context.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px', position: 'relative', zIndex: 1 }}>
                      <motion.div
                        whileHover={{ scale: 1.03, y: -5 }} whileTap={{ scale: 0.98 }}
                        onClick={() => setInterviewType('technical')}
                        style={{
                          padding: '32px 24px', borderRadius: '24px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.3s',
                          background: interviewType === 'technical' ? 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))' : 'var(--glass-bg)',
                          border: interviewType === 'technical' ? '2px solid rgba(99,102,241,0.5)' : '2px solid rgba(255,255,255,0.08)',
                          boxShadow: interviewType === 'technical' ? '0 20px 40px rgba(99,102,241,0.2)' : 'none'
                        }}
                      >
                        <div style={{ background: interviewType === 'technical' ? 'var(--primary-color)' : 'var(--glass-hover-strong)', width: '64px', height: '64px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--text-main)', transition: 'all 0.3s' }}>
                          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                        </div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>Tech</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted-heavy)' }}>DSA, System Design, Languages</p>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.03, y: -5 }} whileTap={{ scale: 0.98 }}
                        onClick={() => setInterviewType('behavioral')}
                        style={{
                          padding: '32px 24px', borderRadius: '24px', cursor: 'pointer', textAlign: 'center', transition: 'all 0.3s',
                          background: interviewType === 'behavioral' ? 'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(59,130,246,0.1))' : 'var(--glass-bg)',
                          border: interviewType === 'behavioral' ? '2px solid rgba(6,182,212,0.5)' : '2px solid rgba(255,255,255,0.08)',
                          boxShadow: interviewType === 'behavioral' ? '0 20px 40px rgba(6,182,212,0.2)' : 'none'
                        }}
                      >
                        <div style={{ background: interviewType === 'behavioral' ? 'var(--accent-color)' : 'var(--glass-hover-strong)', width: '64px', height: '64px', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: 'var(--text-main)', transition: 'all 0.3s' }}>
                          <Users size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>Non-Tech</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted-heavy)' }}>Culture Fit, STAR method, Leadership</p>
                      </motion.div>
                    </div>
                    <AnimatePresence>
                      {interviewType && (
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} style={{ position: 'relative', zIndex: 1 }}>
                          <motion.button
                            whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(99,102,241,0.4)' }} whileTap={{ scale: 0.98 }}
                            onClick={() => navigate('/assessment/setup', { state: { type: interviewType } })}
                            style={{
                              width: '100%', padding: '20px', borderRadius: '20px', background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)', backgroundSize: '200% 200%', color: 'var(--text-main)', border: 'none', fontWeight: 800, fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontFamily: "'Space Grotesk', sans-serif", textTransform: 'uppercase', letterSpacing: '1px'
                            }}
                          >
                            Initialize Environment <Play size={20} fill="currentColor" />
                          </motion.button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  {/* Progress & Recommendations */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    <motion.div variants={itemVariants} style={{ ...glassPanel, padding: '36px' }}>
                      <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ background: 'rgba(234,179,8,0.1)', padding: '8px', borderRadius: '10px', color: '#facc15' }}><Trophy size={18} /></div> Skill Radar
                      </h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {[{ skill: 'Backend Architecture', score: 92, color: 'var(--primary-color)' }, { skill: 'React / Frontend', score: 85, color: 'var(--secondary-color)' }, { skill: 'Communication', score: 78, color: 'var(--accent-color)' }].map(item => (
                          <div key={item.skill}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                              <span style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>{item.skill}</span>
                              <span style={{ fontSize: '0.9rem', color: 'var(--text-main)', fontWeight: 800 }}>{item.score}%</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'var(--card-bg)', borderRadius: '10px', overflow: 'hidden' }}>
                              <motion.div initial={{ width: 0 }} animate={{ width: `${item.score}%` }} transition={{ duration: 1.5, delay: 0.5, type: 'spring' }} style={{ height: '100%', background: item.color, borderRadius: '10px' }} />
                            </div>
                          </div>
                        ))}
                      </div>
                      <motion.button whileHover={{ backgroundColor: 'var(--glass-hover-strong)' }} style={{ width: '100%', marginTop: '32px', padding: '14px', borderRadius: '14px', background: 'var(--glass-hover)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-main)', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                        <FileText size={18} /> View Advanced Analytics
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              )}

              {activeTab === 'ats' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <AtsResumeScorer />
                </motion.div>
              )}

              {activeTab === 'results' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ ...glassPanel, padding: '60px', textAlign: 'center' }}>
                  <ClipboardList size={48} color="var(--primary-color)" style={{ marginBottom: '24px' }} />
                  <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '16px' }}>Interview History</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>You haven't completed any interviews yet. Complete your first session to see detailed performance reports here.</p>
                </motion.div>
              )}

              {activeTab === 'resume' && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ ...glassPanel, padding: '60px', textAlign: 'center' }}>
                  <PenTool size={48} color="var(--secondary-color)" style={{ marginBottom: '24px' }} />
                  <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '16px' }}>AI Resume Builder</h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Our AI-powered resume builder is coming soon. You'll be able to generate industry-standard resumes tailored to specific job descriptions.</p>
                </motion.div>
              )}
            </div>
          )}

        </motion.div>
      </main>

    </div>
  );
};

const UploadIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
);

export default Dashboard;
