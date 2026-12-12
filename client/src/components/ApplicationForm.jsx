import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import api from '../services/api';

const statuses = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
const initial = { company: '', role: '', status: 'Applied', location: '', jobUrl: '', salary: '', appliedDate: new Date().toISOString().slice(0,10), notes: '' };

export default function ApplicationForm({ existing }) {
  const [form, setForm] = useState(existing ? { ...initial, ...existing, appliedDate: existing.appliedDate?.slice(0,10) || initial.appliedDate } : initial);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();
  const change = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const submit = async e => {
    e.preventDefault(); setError('');
    if (!form.company.trim() || !form.role.trim()) return setError('Company and role are required.');
    try {
      setSaving(true);
      if (existing) await api.put(`/applications/${existing._id}`, form);
      else await api.post('/applications', form);
      navigate('/applications');
    } catch (err) { setError(err.response?.data?.message || 'Could not save application.'); }
    finally { setSaving(false); }
  };
  return <div className="form-wrap">
    <button className="back-link" onClick={() => navigate(-1)}><ArrowLeft size={16}/> Back</button>
    <div className="form-heading"><div><div className="eyebrow">JOB SEARCH</div><h2>{existing ? 'Update application' : 'Add a new application'}</h2><p>Keep all the important details in one place.</p></div></div>
    <form className="panel application-form" onSubmit={submit}>
      {error && <div className="alert error">{error}</div>}
      <div className="form-grid">
        <label>Company name *<input name="company" value={form.company} onChange={change} maxLength="100" required placeholder="e.g. Acme Inc."/></label>
        <label>Job title *<input name="role" value={form.role} onChange={change} maxLength="100" required placeholder="e.g. Frontend Developer"/></label>
        <label>Application status<select name="status" value={form.status} onChange={change}>{statuses.map(s => <option key={s}>{s}</option>)}</select></label>
        <label>Applied date<input type="date" name="appliedDate" value={form.appliedDate} onChange={change}/></label>
        <label>Location<input name="location" value={form.location} onChange={change} maxLength="100" placeholder="e.g. Bengaluru / Remote"/></label>
        <label>Salary / package<input name="salary" value={form.salary} onChange={change} maxLength="60" placeholder="e.g. ₹6–8 LPA"/></label>
        <label className="full-field">Job posting URL<input type="url" name="jobUrl" value={form.jobUrl} onChange={change} placeholder="https://company.com/careers/role"/></label>
        <label className="full-field">Notes<textarea name="notes" value={form.notes} onChange={change} maxLength="2000" rows="4" placeholder="Recruiter details, interview notes, follow-up reminders..."/></label>
      </div>
      <div className="form-actions"><button type="button" className="btn-secondary" onClick={() => navigate('/applications')}>Cancel</button><button className="btn-primary" disabled={saving}><Save size={16}/>{saving ? 'Saving...' : 'Save application'}</button></div>
    </form>
  </div>;
}
