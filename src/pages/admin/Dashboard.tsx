import React, { useEffect, useState } from 'react';
import { getComplaints } from '../../lib/storage';
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Users,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { motion } from 'motion/react';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    resolved: 0,
    highPriority: 0,
  });
  const [recentComplaints, setRecentComplaints] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const allComplaints = getComplaints();
        
        setStats({
          total: allComplaints.length,
          pending: allComplaints.filter((c: any) => c.status === 'Pending').length,
          resolved: allComplaints.filter((c: any) => c.status === 'Resolved').length,
          highPriority: allComplaints.filter((c: any) => c.priority === 'High').length,
        });

        // Get 5 most recent
        const sorted = [...allComplaints].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        setRecentComplaints(sorted.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statCards = [
    { label: 'Total Reports', value: stats.total, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Pending Cases', value: stats.pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Resolved Cases', value: stats.resolved, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'High Priority', value: stats.highPriority, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="h-32 bg-white rounded-xl border border-slate-200"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card p-6 flex items-center gap-6"
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${stat.bg}`}>
              <stat.icon className={`w-7 h-7 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-3xl font-display font-bold text-maroon-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Complaints Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-maroon-900">Recent Submissions</h3>
            <Link to="/admin/complaints" className="text-sm font-medium text-maroon-900 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="card overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Ref Number</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Incident</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Status</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentComplaints.map((complaint) => (
                  <tr key={complaint.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => window.location.href = `/admin/complaints/${complaint.id}`}>
                    <td className="px-6 py-4 font-mono text-sm font-bold text-maroon-900">{complaint.reference_number}</td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-sm">{complaint.incident_type}</p>
                      <p className="text-xs text-slate-500">{complaint.resident_name}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-widest ${
                        complaint.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                        complaint.status === 'Verified' ? 'bg-blue-100 text-blue-700' :
                        complaint.status === 'Assigned' ? 'bg-purple-100 text-purple-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {complaint.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-widest ${
                        complaint.priority === 'High' ? 'bg-red-100 text-red-700' :
                        complaint.priority === 'Medium' ? 'bg-blue-100 text-blue-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {complaint.priority}
                      </span>
                    </td>
                  </tr>
                ))}
                {recentComplaints.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-500">No recent submissions found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions / Activity Feed */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-maroon-900">System Overview</h3>
          <div className="card p-6 space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-maroon-900 text-white">
              <TrendingUp className="w-8 h-8 text-blue-400" />
              <div>
                <p className="text-xs text-blue-200 uppercase tracking-widest">Monthly Growth</p>
                <p className="text-xl font-bold">+12% Reports</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Quick Links</p>
              <div className="grid grid-cols-1 gap-2">
                <Link to="/admin/complaints" className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all">
                  <span className="text-sm font-medium">Pending Approvals</span>
                  <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">{stats.pending}</span>
                </Link>
                <Link to="/admin/residents" className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all">
                  <span className="text-sm font-medium">Resident Records</span>
                  <Users className="w-4 h-4 text-slate-400" />
                </Link>
                <Link to="/admin/logs" className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all">
                  <span className="text-sm font-medium">System Audit Logs</span>
                  <History className="w-4 h-4 text-slate-400" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import { History } from 'lucide-react';

export default Dashboard;
