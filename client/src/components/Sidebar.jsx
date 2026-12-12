import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BriefcaseBusiness, Plus, LogOut, Layers3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const leave = () => { logout(); navigate('/login'); };
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark"><Layers3 size={20}/></div><span>apply<span className="brand-accent">track</span></span></div>
    <div className="workspace-label">WORKSPACE</div>
    <nav className="side-nav">
      <NavLink to="/" end><LayoutDashboard size={18}/> Overview</NavLink>
      <NavLink to="/applications"><BriefcaseBusiness size={18}/> Applications</NavLink>
      <NavLink to="/applications/new" className="new-link"><Plus size={18}/> Add application</NavLink>
    </nav>
    <div className="sidebar-bottom">
      <div className="user-card"><div className="avatar">{user?.name?.[0]?.toUpperCase() || 'U'}</div><div className="user-meta"><strong>{user?.name}</strong><span>{user?.email}</span></div></div>
      <button className="logout-btn" onClick={leave}><LogOut size={17}/> Sign out</button>
    </div>
  </aside>;
}
