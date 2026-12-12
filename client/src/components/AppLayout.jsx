import { Outlet, useLocation } from 'react-router-dom';
import { Bell, Search } from 'lucide-react';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

const titles = { '/': 'Overview', '/applications': 'Applications', '/applications/new': 'Add application' };
export default function AppLayout() {
  const location = useLocation();
  const { user } = useAuth();
  const title = location.pathname.startsWith('/applications/edit') ? 'Edit application' : (titles[location.pathname] || 'Workspace');
  return <div className="app-shell"><Sidebar/><main className="main-area">
    <header className="topbar"><div><div className="eyebrow">YOUR WORKSPACE</div><h1>{title}</h1></div>
      <div className="topbar-right"><div className="welcome">Welcome back, <b>{user?.name?.split(' ')[0]}</b></div><div className="top-avatar">{user?.name?.[0]?.toUpperCase()}</div></div>
    </header>
    <div className="page-content"><Outlet/></div>
  </main></div>;
}
