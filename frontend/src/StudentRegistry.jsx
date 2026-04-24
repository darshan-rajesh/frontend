import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Search, TrendingUp, UserPlus, FileText, CheckCircle, Upload as UploadIcon, X } from 'lucide-react';

const StudentRegistry = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [enrollMethod, setEnrollMethod] = useState(null);
  const [enrollForm, setEnrollForm] = useState({ name: '', email: '', credits: '5' });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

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

  const downloadCSV = () => {
    const headers = ["Name", "Email", "Progress (Credits)", "Global Score"];
    const rows = students.map(s => [
      `"${s.name}"`,
      `"${s.email}"`,
      `"${s.credits}"`,
      `"${s.score}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
        + headers.join(",") + "\n" 
        + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "student_registry_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } } };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg-color)', color: 'var(--text-main)', fontFamily: "'Inter', sans-serif" }}>
      
      {/* Top Header */}
      <div style={{ padding: '24px 48px', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--card-bg)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <motion.button whileHover={{ x: -4 }} onClick={() => navigate('/dashboard', { state: { role: 'admin' } })} style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '12px', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', cursor: 'pointer' }}>
            <ArrowLeft size={20} />
          </motion.button>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0, fontFamily: "'Space Grotesk', sans-serif" }}>Student Registry</h1>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>Comprehensive overview of all enrolled candidates</span>
          </div>
        </div>
        
        <motion.button 
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={downloadCSV}
          style={{ background: 'var(--success-color)', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '12px', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 8px 16px var(--success-glow)' }}
        >
          <Download size={18} /> Export as CSV
        </motion.button>
      </div>

      <div style={{ padding: '48px', maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '32px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.8fr) minmax(0, 1fr)', gap: '32px' }}>
          
          {/* Main Table Panel */}
          <motion.div variants={itemVariants} initial="hidden" animate="visible" style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', borderRadius: '24px', padding: '36px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
                <Search size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted-heavy)' }} />
                <input 
                  type="text" placeholder="Search by name, email..." 
                  value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ width: '100%', padding: '12px 14px 12px 44px', borderRadius: '50px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', outline: 'none', color: 'var(--text-main)' }} 
                />
              </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 8px', textAlign: 'left' }}>
                <thead>
                  <tr>
                    <th style={{ padding: '0 16px 16px', color: 'var(--text-muted-heavy)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Candidate Info</th>
                    <th style={{ padding: '0 16px 16px', color: 'var(--text-muted-heavy)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Progress (Credits)</th>
                    <th style={{ padding: '0 16px 16px', color: 'var(--text-muted-heavy)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Global Rank</th>
                    <th style={{ padding: '0 16px 16px', textAlign: 'right' }}></th>
                  </tr>
                </thead>
                <motion.tbody variants={containerVariants} initial="hidden" animate="visible">
                  {filteredStudents.length > 0 ? filteredStudents.map((student, i) => (
                    <motion.tr key={i} variants={itemVariants} whileHover={{ backgroundColor: 'var(--glass-hover-strong)' }} style={{ cursor: 'pointer' }}>
                      <td style={{ background: 'var(--glass-panel)', padding: '16px', borderRadius: '16px 0 0 16px', borderTop: '1px solid var(--table-border)', borderBottom: '1px solid var(--table-border)', borderLeft: '1px solid var(--table-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--glass-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)', fontWeight: 'bold' }}>{student.name.charAt(0)}</div>
                          <div>
                            <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '1rem', marginBottom: '2px' }}>{student.name}</div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted-heavy)' }}>{student.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ background: 'var(--glass-panel)', padding: '16px', borderTop: '1px solid var(--table-border)', borderBottom: '1px solid var(--table-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ flex: 1, minWidth: '80px', height: '6px', background: 'var(--glass-bg)', borderRadius: '10px', overflow: 'hidden' }}>
                            <motion.div initial={{ width: 0 }} animate={{ width: `${(parseInt(student.credits.split('/')[0]) / parseInt(student.credits.split('/')[1])) * 100}%` }} transition={{ duration: 1, delay: 0.2 }} style={{ height: '100%', background: 'linear-gradient(90deg, var(--primary-color), var(--accent-light))', borderRadius: '10px' }} />
                          </div>
                          <span style={{ fontWeight: 700, color: 'var(--text-muted-heavy)', fontSize: '0.85rem' }}>{student.credits}</span>
                        </div>
                      </td>
                      <td style={{ background: 'var(--glass-panel)', padding: '16px', borderTop: '1px solid var(--table-border)', borderBottom: '1px solid var(--table-border)' }}>
                        <span style={{ background: 'var(--success-glow)', color: 'var(--success-color)', padding: '6px 12px', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <TrendingUp size={14} /> {student.score}
                        </span>
                      </td>
                      <td style={{ background: 'var(--glass-panel)', padding: '16px', borderRadius: '0 16px 16px 0', textAlign: 'right', borderTop: '1px solid var(--table-border)', borderBottom: '1px solid var(--table-border)', borderRight: '1px solid var(--table-border)' }}>
                        <motion.button whileHover={{ scale: 1.1, background: 'var(--primary-glow)' }} style={{ padding: '8px 16px', borderRadius: '10px', background: 'var(--glass-hover)', color: 'var(--primary-color)', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', transition: 'background 0.2s' }}>Details</motion.button>
                      </td>
                    </motion.tr>
                  )) : (
                    <tr>
                      <td colSpan="4" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>No candidates found matching '{searchQuery}'</td>
                    </tr>
                  )}
                </motion.tbody>
              </table>
            </div>
          </motion.div>

          {/* Enrollment Panel */}
          <motion.div variants={itemVariants} initial="hidden" animate="visible" style={{ background: 'var(--card-bg)', border: '1px solid var(--glass-border)', borderRadius: '24px', padding: '32px', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <div style={{ background: 'var(--primary-glow-light)', padding: '8px', borderRadius: '10px', color: 'var(--primary-color)' }}><UserPlus size={20} /></div>
              Add Candidates
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setEnrollMethod('individual')} style={{ padding: '16px', borderRadius: '16px', background: enrollMethod === 'individual' ? 'var(--primary-glow-light)' : 'var(--glass-bg)', border: enrollMethod === 'individual' ? '1px solid var(--primary-glow)' : '1px solid var(--glass-border)', color: enrollMethod === 'individual' ? 'var(--text-main)' : 'var(--text-muted-heavy)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}>
                <UserPlus size={24} style={{ color: enrollMethod === 'individual' ? 'var(--primary-color)' : 'inherit' }} />
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Manual Entry</span>
              </motion.button>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setEnrollMethod('bulk')} style={{ padding: '16px', borderRadius: '16px', background: enrollMethod === 'bulk' ? 'var(--secondary-glow)' : 'var(--glass-bg)', border: enrollMethod === 'bulk' ? '1px solid rgba(168,85,247,0.4)' : '1px solid var(--glass-border)', color: enrollMethod === 'bulk' ? 'var(--text-main)' : 'var(--text-muted-heavy)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }}>
                <FileText size={24} style={{ color: enrollMethod === 'bulk' ? 'var(--secondary-color)' : 'inherit' }} />
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>CSV Import</span>
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              {enrollMethod === 'individual' && (
                <motion.form key="individual" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} onSubmit={handleEnroll} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Candidate Name</label>
                    <input type="text" required placeholder="Jane Smith" value={enrollForm.name} onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })} style={{ width: '100%', padding: '12px 14px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', outline: 'none', color: 'var(--text-main)' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Institutional Email</label>
                    <input type="email" required placeholder="jane@stanford.edu" value={enrollForm.email} onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })} style={{ width: '100%', padding: '12px 14px', borderRadius: '12px', border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', outline: 'none', color: 'var(--text-main)' }} />
                  </div>
                  <motion.button type="submit" disabled={isLoading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ marginTop: '8px', padding: '16px', borderRadius: '14px', background: 'var(--primary-color)', color: '#fff', border: 'none', fontWeight: 800, cursor: 'pointer', fontSize: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                    {isLoading ? 'Processing...' : <><CheckCircle size={18} /> Provision Access</>}
                  </motion.button>
                </motion.form>
              )}
              {enrollMethod === 'bulk' && (
                <motion.div key="bulk" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} style={{ border: '2px dashed var(--glass-border)', borderRadius: '16px', padding: '40px 20px', textAlign: 'center', cursor: 'pointer', background: 'var(--glass-subtle)' }}>
                  <div style={{ background: 'var(--glass-hover)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', color: 'var(--text-muted-heavy)' }}><UploadIcon size={28} /></div>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '1.1rem', marginBottom: '8px' }}>Drag & Drop your CSV file here</h4>
                  <p style={{ color: 'var(--text-muted-heavy)', fontSize: '0.85rem' }}>or click to browse from computer. Format: Name, Email</p>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default StudentRegistry;
