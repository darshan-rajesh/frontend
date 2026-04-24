import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './Landing';
import Login from './Login';
import Contact from './Contact';
import Dashboard from './Dashboard';
import AssessmentSetup from './AssessmentSetup';
import Profile from './Profile';
import StudentRegistry from './StudentRegistry';
import InterviewCheck from './InterviewCheck';
import { ThemeProvider } from './ThemeContext';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/registry" element={<StudentRegistry />} />
          <Route path="/assessment/setup" element={<AssessmentSetup />} />
          <Route path="/interview/check" element={<InterviewCheck />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
