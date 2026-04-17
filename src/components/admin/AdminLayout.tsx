import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Sidebar from './Sidebar';
import { Loader2, ShieldAlert } from 'lucide-react';

const AdminLayout: React.FC = () => {
  const { user, profile, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-10 h-10 text-maroon-900 animate-spin" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />
      <div className="flex-grow flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-maroon-900">
              {location.pathname === '/admin' ? 'Dashboard Overview' : 
               location.pathname.includes('complaints') ? 'Incident Management' :
               location.pathname.includes('residents') ? 'Resident Records' :
               location.pathname.includes('logs') ? 'Audit Logs' : 'Admin Panel'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-maroon-900">{profile?.full_name}</p>
              <p className="text-xs text-slate-500 capitalize">{profile?.role}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-maroon-900 flex items-center justify-center text-white font-bold">
              {profile?.full_name?.charAt(0)}
            </div>
          </div>
        </header>
        <main className="p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
