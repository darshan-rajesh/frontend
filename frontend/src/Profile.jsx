import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, LogOut, User, Mail, Hash, Book, ShieldCheck } from 'lucide-react';

const Profile = () => {
  const navigate = useNavigate();
  // Mock data for the profile
  const user = {
    name: "Alex Mercer",
    email: "alex.mercer@university.edu",
    rollNumber: "CS-2024-089",
    major: "Computer Science",
    role: "student"
  };

  const handleLogout = () => navigate('/');

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-color)', overflow: 'hidden', fontFamily: "'Inter', sans-serif", justifyContent: 'center', padding: '40px' }}>
      
      {/* Background Orbs */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
         <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.15, 0.1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} style={{ position: 'absolute', top: '-10%', left: '-5%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(60px)' }} />
         <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.12, 0.08] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }} style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '800px', height: '800px', background: 'radial-gradient(circle, rgba(168,85,247,0.15) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(80px)' }} />
      </div>

      <motion.div 
        variants={containerVariants} initial="hidden" animate="visible"
        style={{ width: '100%', maxWidth: '800px', position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '32px' }}
      >
        {/* Header */}
        <motion.div variants={itemVariants} style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <motion.button 
            whileHover={{ scale: 1.1, background: 'var(--glass-hover-strong)' }} whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/dashboard')}
            style={{ padding: '12px', borderRadius: '16px', background: 'var(--glass-hover)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer', color: 'var(--text-main)', backdropFilter: 'blur(10px)' }}
          >
            <ChevronLeft size={24} />
          </motion.button>
          <div>
            <h1 style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--text-main)', margin: 0, fontFamily: "'Space Grotesk', sans-serif" }}>User Profile</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '4px' }}>Manage your account and academic details</p>
          </div>
        </motion.div>

        {/* Profile Card */}
        <motion.div variants={itemVariants} style={{ background: 'var(--glass-panel)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '32px', overflow: 'hidden', boxShadow: '0 24px 80px rgba(0,0,0,0.4)', position: 'relative' }}>
          
          <div style={{ height: '160px', background: 'linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(168,85,247,0.2) 100%)', position: 'relative' }}>
            <div style={{ position: 'absolute', bottom: -50, left: 40, width: '120px', height: '120px', borderRadius: '32px', background: 'linear-gradient(135deg, #3730a3, #4c1d95)', border: '6px solid #05080f', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', fontSize: '3rem', fontWeight: 'bold', boxShadow: '0 12px 40px rgba(0,0,0,0.5)' }}>
              AM
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleLogout}
              style={{ position: 'absolute', top: 32, right: 32, display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', background: 'var(--danger-glow)', color: 'var(--danger-color)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '12px', cursor: 'pointer', fontWeight: 600, backdropFilter: 'blur(10px)' }}
            >
              <LogOut size={18} /> Logout
            </motion.button>
          </div>

          <div style={{ padding: '70px 40px 40px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h2 style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-main)', margin: 0 }}>{user.name}</h2>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'var(--success-glow)', padding: '6px 12px', borderRadius: '50px', border: '1px solid rgba(52,211,153,0.3)' }}>
                  <ShieldCheck size={14} color="#34d399" />
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--success-color)', textTransform: 'uppercase', letterSpacing: '1px' }}>Verified Student</span>
                </div>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Book size={18} /> {user.major}
              </p>
            </div>

            <div style={{ height: '1px', background: 'var(--glass-border)' }} />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '20px', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ background: 'var(--primary-glow-light)', padding: '12px', borderRadius: '14px', color: 'var(--primary-light)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted-heavy)', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>Institutional Email</div>
                  <div style={{ fontSize: '1.1rem', color: 'var(--text-main)', fontWeight: 600 }}>{user.email}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '20px', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ background: 'var(--secondary-glow)', padding: '12px', borderRadius: '14px', color: 'var(--secondary-light)' }}>
                  <Hash size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted-heavy)', fontWeight: 600, marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '1px' }}>College Roll Number</div>
                  <div style={{ fontSize: '1.1rem', color: 'var(--text-main)', fontWeight: 600 }}>{user.rollNumber}</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Profile;
