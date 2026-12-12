import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness, MessageSquare, Trophy, XCircle, Plus, ArrowUpRight, CalendarDays } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../services/api';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    Promise.all([api.get('/applications/stats'), api.get('/applications')])
      .then(([s, a]) => { setStats(s.data); setRecent(a.data.applications.slice(0,5)); })
      .catch(err => setError(err.response?.data?.message || 'Unable to load dashboard.'));
  }, []);
  if (error) return <div className="alert error">{error}</div>;
  if (!stats) return <div className="loading-line">Loading your workspace...</div>;
  const chartData = Object.entries(stats.byStatus).map(([name, count]) => ({ name, count }));
  const dateLabel = new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());
  return <div className="dashboard-page">
    <div className="welcome-row"><div><div className="eyebrow">YOUR JOB SEARCH AT A GLANCE</div><h2>Good things take <span>momentum.</span></h2><p>Every application is a step closer to the right opportunity.</p></div><Link to="/applications/new" className="btn-primary"><Plus size={17}/> Add application</Link></div>
    <div className="date-strip"><CalendarDays size={16}/>{dateLabel}</div>
    <div className="stats-grid">
      <StatCard label="Total applications" value={stats.total} hint="All tracked opportunities" icon={BriefcaseBusiness} tone="violet"/>
      <StatCard label="Interviews" value={stats.interviews} hint="Conversations in progress" icon={MessageSquare} tone="blue"/>
      <StatCard label="Offers received" value={stats.offers} hint="A reason to celebrate" icon={Trophy} tone="green"/>
      <StatCard label="Not moving forward" value={stats.rejections} hint="Keep the momentum going" icon={XCircle} tone="orange"/>
    </div>
    <div className="dashboard-grid">
      <section className="panel chart-panel"><div className="section-heading"><div><h3>Application pipeline</h3><p>Where your applications stand</p></div><span className="tiny-tag">ALL TIME</span></div>
        {stats.total ? <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} margin={{top:12,right:8,left:-22,bottom:0}}><CartesianGrid stroke="#252a35" vertical={false}/><XAxis dataKey="name" tick={{fill:'#8992a4',fontSize:11}} axisLine={false} tickLine={false}/><YAxis allowDecimals={false} tick={{fill:'#8992a4',fontSize:11}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:'#171b24',border:'1px solid #303747',borderRadius:10,color:'#fff'}} cursor={{fill:'#242a36'}}/><Bar dataKey="count" fill="#8b7cff" radius={[6,6,0,0]} maxBarSize={42}/></BarChart></ResponsiveContainer></div> : <div className="empty-chart"><div className="empty-icon"><BriefcaseBusiness/></div><b>Your pipeline starts here</b><span>Add your first application to see your progress.</span><Link to="/applications/new">Add an application <ArrowUpRight size={14}/></Link></div>}
      </section>
      <section className="panel quick-panel"><div className="section-heading"><div><h3>Quick snapshot</h3><p>A look at your progress</p></div></div>
        <div className="snapshot-total"><strong>{stats.total ? Math.round((stats.interviews + stats.offers) / stats.total * 100) : 0}%</strong><span>Interview or offer rate</span></div>
        <div className="snapshot-list">{Object.entries(stats.byStatus).map(([name,count]) => <div className="snapshot-row" key={name}><span className={`snapshot-dot dot-${name.toLowerCase()}`}/><span>{name}</span><b>{count}</b></div>)}</div>
      </section>
    </div>
    <section className="panel recent-panel"><div className="section-heading"><div><h3>Recent applications</h3><p>Your latest job search activity</p></div><Link to="/applications" className="text-link">View all <ArrowUpRight size={15}/></Link></div>
      {recent.length ? <div className="table-wrap"><table><thead><tr><th>COMPANY / ROLE</th><th>DATE APPLIED</th><th>STATUS</th><th></th></tr></thead><tbody>{recent.map(item=><tr key={item._id}><td><div className="company-cell"><div className="company-logo">{item.company?.[0]?.toUpperCase()}</div><div><b>{item.company}</b><span>{item.role}</span></div></div></td><td>{new Date(item.appliedDate).toLocaleDateString()}</td><td><StatusBadge status={item.status}/></td><td><Link className="row-arrow" to={`/applications/edit/${item._id}`}><ArrowUpRight size={16}/></Link></td></tr>)}</tbody></table></div> : <div className="empty-row">No applications yet. Add your first opportunity to get started.</div>}
    </section>
  </div>;
}
