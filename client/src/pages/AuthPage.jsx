import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Layers3, ArrowRight, BriefcaseBusiness } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const { user, authenticate } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/" replace/>;
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError('');
    try { setBusy(true); await authenticate(isRegister ? 'register' : 'login', form); navigate('/'); }
    catch (err) { setError(err.response?.data?.message || 'Something went wrong.'); }
    finally { setBusy(false); }
  };
  return <div className="auth-screen">
    <section className="auth-visual"><div className="brand auth-brand"><div className="brand-mark"><Layers3 size={20}/></div><span>apply<span className="brand-accent">track</span></span></div>
      <div className="visual-copy"><div className="visual-tag"><BriefcaseBusiness size={15}/> YOUR NEXT CHAPTER STARTS HERE</div><h1>Make your next<br/><span>move count.</span></h1><p>One calm, organized space for every opportunity you're chasing.</p>
        <div className="visual-points"><div><b>01</b><span>Track every application</span></div><div><b>02</b><span>Stay ready for interviews</span></div><div><b>03</b><span>See your progress clearly</span></div></div></div>
      <div className="visual-footer">A little more organized. A lot more in control.</div>
    </section>
    <section className="auth-form-side"><div className="auth-form-box"><div className="eyebrow">{isRegister ? 'GET STARTED' : 'WELCOME BACK'}</div><h2>{isRegister ? 'Create your account' : 'Sign in to ApplyTrack'}</h2><p className="muted">{isRegister ? 'Start organizing your job search today.' : 'Your next opportunity is waiting.'}</p>
      <form onSubmit={submit} className="auth-form">
        {error && <div className="alert error">{error}</div>}
        {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} required minLength="2" maxLength="60" placeholder="Your name"/></label>}
        <label>Email address<input type="email" name="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label>
        <label>Password<input type="password" name="password" value={form.password} onChange={change} required minLength="8" placeholder="At least 8 characters"/></label>
        <button className="btn-primary auth-submit" disabled={busy}>{busy ? 'Please wait...' : isRegister ? 'Create account' : 'Sign in'} <ArrowRight size={17}/></button>
      </form>
      <div className="auth-switch">{isRegister ? 'Already have an account?' : "Don't have an account?"} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Sign in' : 'Create one'}</Link></div>
    </div></section>
  </div>;
}
