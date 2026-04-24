import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './ThemeContext';

const ThemeToggle = ({ position = 'fixed' }) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      id="theme-toggle-btn"
      onClick={toggleTheme}
      style={{
        position,
        top: position === 'fixed' ? '20px' : 'auto',
        right: position === 'fixed' ? '20px' : 'auto',
        width: '50px',
        height: '50px',
        borderRadius: '10px',
        background: isDark ? '#333' : '#eee',
        color: isDark ? 'yellow' : 'blue',
        border: '3px solid red', // DEBUG: Extreme visibility
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        zIndex: 99999,
        padding: 0
      }}
    >
      {isDark ? 'SUN' : 'MOON'}
    </button>
  );
};
  );
};

export default ThemeToggle;
