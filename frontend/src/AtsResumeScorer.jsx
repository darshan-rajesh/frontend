import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle, AlertTriangle, BarChart3, ChevronRight, Check } from 'lucide-react';

const AtsResumeScorer = () => {
  const [cvFile, setCvFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);

  const handleScan = async () => {
    if (!cvFile) {
      alert("Please upload a resume first.");
      return;
    }

    setIsScanning(true);
    setResult(null);

    const formData = new FormData();
    formData.append('file', cvFile);

    try {
      const response = await fetch('/api/ats/score', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        alert(data.message || "Failed to analyze resume.");
      }
    } catch (err) {
      console.error("ATS Error:", err);
      alert("Error connecting to the analysis server.");
    } finally {
      setIsScanning(false);
    }
  };

  const cardStyle = { background: 'var(--glass-bg)', padding: '32px', borderRadius: '24px', border: '1px solid var(--glass-border)' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ ...cardStyle, background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))', borderLeft: '4px solid var(--primary-color)' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>ATS Resume Analyzer</h2>
        <p style={{ color: 'var(--text-muted)' }}>Upload your CV to see how modern Applicant Tracking Systems parse and score your profile against top tech roles.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1.5fr' : '1fr', gap: '32px' }}>
        
        {/* Upload Section */}
        <motion.div layout style={cardStyle}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <FileText size={20} color="var(--primary-color)" /> Upload Resume
          </h3>
          
          <div 
            style={{ 
              border: '2px dashed var(--glass-border)', borderRadius: '20px', padding: '40px 20px', textAlign: 'center', 
              background: cvFile ? 'var(--primary-glow-light)' : 'var(--glass-panel)', transition: 'all 0.2s', cursor: 'pointer',
              marginBottom: '24px'
            }}
            onClick={() => document.getElementById('ats-cv').click()}
          >
            <input type="file" id="ats-cv" hidden accept=".pdf,.doc,.docx" onChange={(e) => setCvFile(e.target.files[0])} />
            <Upload size={36} color={cvFile ? 'var(--primary-color)' : 'var(--text-muted-heavy)'} style={{ marginBottom: '16px' }} />
            <div style={{ fontWeight: 600, fontSize: '1.1rem', color: cvFile ? 'var(--primary-color)' : 'var(--text-main)' }}>
              {cvFile ? cvFile.name : 'Select or drop your CV here'}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted-heavy)', marginTop: '8px' }}>Supports PDF, DOCX</p>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={handleScan} disabled={isScanning || !cvFile}
            style={{
              width: '100%', padding: '16px', borderRadius: '16px',
              background: isScanning ? 'var(--glass-hover-strong)' : 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))', 
              color: isScanning ? 'var(--text-muted)' : '#fff',
              border: 'none', fontWeight: 800, fontSize: '1rem', cursor: isScanning || !cvFile ? 'not-allowed' : 'pointer',
              display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px'
            }}
          >
            {isScanning ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                  <BarChart3 size={18} />
                </motion.div>
                Parsing Document...
              </span>
            ) : 'Analyze Resume'}
          </motion.button>
        </motion.div>

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} style={{ ...cardStyle, display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--glass-border)" strokeWidth="3" />
                    <motion.path 
                      initial={{ strokeDasharray: '0, 100' }} animate={{ strokeDasharray: `${result.score}, 100` }} transition={{ duration: 1.5, ease: "easeOut" }}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" 
                      fill="none" stroke="var(--primary-color)" strokeWidth="3" strokeDasharray={`${result.score}, 100`} 
                    />
                  </svg>
                  <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>{result.score}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/100</span>
                  </div>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '8px' }}>Match Score</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Your resume scores higher than {result.score - 15}% of applicants in our system.</p>
                </div>
              </div>

              <div style={{ padding: '20px', borderRadius: '16px', background: 'var(--glass-panel)', border: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <CheckCircle size={20} color="var(--success-color)" style={{ marginTop: '2px' }} />
                  <div>
                    <h4 style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '4px' }}>System Feedback</h4>
                    <p style={{ color: 'var(--text-muted-heavy)', fontSize: '0.9rem', lineHeight: 1.5 }}>{result.feedback}</p>
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={{ background: 'var(--glass-panel)', padding: '20px', borderRadius: '16px' }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>Found Keywords</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {result.keywordsFound.map(kw => (
                      <span key={kw} style={{ background: 'var(--success-glow)', color: 'var(--success-color)', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Check size={12} /> {kw}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div style={{ background: 'var(--glass-panel)', padding: '20px', borderRadius: '16px' }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>Missing Context</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {result.keywordsMissing.map(kw => (
                      <span key={kw} style={{ background: 'var(--danger-glow)', color: 'var(--danger-color)', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <AlertTriangle size={12} /> {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AtsResumeScorer;
