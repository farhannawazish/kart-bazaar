import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';

export default function AppShell({ user, cartCount, onLogout }) {
  return (
    <div className="app-shell">
      <Topbar user={user} cartCount={cartCount} onLogout={onLogout} />
      <div className="app-body">
        <Sidebar user={user} />
        <main className="main-content"><Outlet /></main>
      </div>
    </div>
  );
}
