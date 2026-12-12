import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, ExternalLink, Pencil, Trash2, BriefcaseBusiness } from 'lucide-react';
import api from '../services/api';
import StatusBadge from '../components/StatusBadge';

const statuses = ['All statuses', 'Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];
export default function Applications() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [error, setError] = useState('');
  const load = async () => {
    try { const { data } = await api.get('/applications', { params: { search, status: status === 'All statuses' ? '' : status } }); setItems(data.applications); setError(''); }
    catch (err) { setError(err.response?.data?.message || 'Could not load applications.'); }
  };
  useEffect(() => { const timer = setTimeout(load, 250); return () => clearTimeout(timer); }, [search, status]);
  const remove = async id => {
    if (!window.confirm('Delete this application? This cannot be undone.')) return;
    try { await api.delete(`/applications/${id}`); load(); }
    catch (err) { setError(err.response?.data?.message || 'Could not delete application.'); }
  };
  return <div className="applications-page">
    <div className="list-intro"><div><div className="eyebrow">YOUR OPPORTUNITIES</div><h2>All applications</h2><p>Keep every opportunity moving forward.</p></div><Link to="/applications/new" className="btn-primary"><Plus size={17}/> Add application</Link></div>
    <div className="toolbar panel"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search company or role..."/></div><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Filter by status">{statuses.map(s=><option key={s}>{s}</option>)}</select></div>
    {error && <div className="alert error">{error}</div>}
    <section className="panel applications-table"><div className="table-title"><div><h3>Applications <span>{items.length}</span></h3><p>Sorted by most recent application date</p></div></div>
      {items.length ? <div className="table-wrap"><table><thead><tr><th>COMPANY / ROLE</th><th>LOCATION</th><th>DATE APPLIED</th><th>STATUS</th><th>LINK</th><th>ACTIONS</th></tr></thead><tbody>{items.map(item=><tr key={item._id}><td><div className="company-cell"><div className="company-logo">{item.company?.[0]?.toUpperCase()}</div><div><b>{item.company}</b><span>{item.role}</span></div></div></td><td>{item.location || '—'}</td><td>{new Date(item.appliedDate).toLocaleDateString()}</td><td><StatusBadge status={item.status}/></td><td>{item.jobUrl ? <a className="external-link" href={item.jobUrl} target="_blank" rel="noreferrer" aria-label="Open job posting"><ExternalLink size={15}/></a> : '—'}</td><td><div className="actions"><Link to={`/applications/edit/${item._id}`} title="Edit"><Pencil size={15}/></Link><button onClick={()=>remove(item._id)} title="Delete"><Trash2 size={15}/></button></div></td></tr>)}</tbody></table></div> : <div className="empty-state"><div className="empty-icon"><BriefcaseBusiness/></div><h3>No applications found</h3><p>{search || status !== 'All statuses' ? 'Try changing your search or filter.' : 'Add your first job application to start tracking your progress.'}</p>{!search && status === 'All statuses' && <Link to="/applications/new" className="btn-primary"><Plus size={16}/> Add application</Link>}</div>}
    </section>
  </div>;
}
