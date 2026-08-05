import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AuthScreen({ onLogin }) {
  const [authMode, setAuthMode] = useState('login');
  const [users, setUsers] = useState([
    { email: 'demo@campus.in', password: 'demo123', name: 'Demo Student', avatar: '🎓', hostel: 'Hostel Block D', room: 'Room 101' }
  ]);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', hostel: '', room: '' });
  const [authError, setAuthError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    const found = users.find(u => u.email === authForm.email && u.password === authForm.password);
    if (found) { onLogin(found); setAuthError(''); }
    else setAuthError('Invalid email or password.');
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!authForm.name || !authForm.email || !authForm.password) { setAuthError('Please fill all required fields.'); return; }
    if (users.find(u => u.email === authForm.email)) { setAuthError('Email already registered.'); return; }
    const newUser = { ...authForm, avatar: '🎓' };
    setUsers([...users, newUser]);
    onLogin(newUser);
    setAuthError('');
  };

  return (
    <div className="auth-screen">
      <motion.div className="auth-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div className="auth-brand">
          <div className="brand-dot-auth"></div>
          <h1>Campus<span>Aura</span></h1>
        </div>
        <p className="auth-subtitle">
          {authMode === 'login' ? 'Welcome back! Sign in to continue.' : 'Join the campus rental network.'}
        </p>
        <div className="auth-tabs">
          <button className={authMode === 'login' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setAuthMode('login'); setAuthError(''); }}>Login</button>
          <button className={authMode === 'signup' ? 'auth-tab active' : 'auth-tab'} onClick={() => { setAuthMode('signup'); setAuthError(''); }}>Sign Up</button>
        </div>
        <AnimatePresence mode="wait">
          <motion.form key={authMode} className="auth-form" onSubmit={authMode === 'login' ? handleLogin : handleSignup}
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
            {authMode === 'signup' && (
              <>
                <label>Full Name *</label>
                <input type="text" placeholder="e.g. Aanya Sharma" value={authForm.name} onChange={e => setAuthForm({ ...authForm, name: e.target.value })} required />
                <label>Hostel & Block</label>
                <input type="text" placeholder="e.g. Hostel Block B" value={authForm.hostel} onChange={e => setAuthForm({ ...authForm, hostel: e.target.value })} />
                <label>Room Number</label>
                <input type="text" placeholder="e.g. Room 214" value={authForm.room} onChange={e => setAuthForm({ ...authForm, room: e.target.value })} />
              </>
            )}
            <label>Email *</label>
            <input type="email" placeholder="yourname@campus.in" value={authForm.email} onChange={e => setAuthForm({ ...authForm, email: e.target.value })} required />
            <label>Password *</label>
            <input type="password" placeholder="••••••••" value={authForm.password} onChange={e => setAuthForm({ ...authForm, password: e.target.value })} required />
            {authError && <p className="auth-error">{authError}</p>}
            <button type="submit" className="auth-submit-btn">{authMode === 'login' ? 'Sign In →' : 'Create Account →'}</button>
            {authMode === 'login' && (
              <p className="auth-hint">Demo: <strong>demo@campus.in</strong> / <strong>demo123</strong></p>
            )}
          </motion.form>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
