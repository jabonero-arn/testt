import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getComplaintById, updateComplaint, getAuditLogs, addAuditLog } from '../../lib/storage';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  User, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  UserCheck,
  Send,
  Loader2,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const ComplaintDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState<any | null>(null);
  const [logs, setLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [staffList, setStaffList] = useState<any[]>([]);
  
  // Form states
  const [newStatus, setNewStatus] = useState('');
  const [newPriority, setNewPriority] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Fetch Complaint
        const data = getComplaintById(id);
        if (data) {
          setComplaint(data);
          setNewStatus(data.status);
          setNewPriority(data.priority);
          setAssignedTo((data as any).assigned_to || '');
        }

        // Fetch Logs
        const allLogs = getAuditLogs();
        const caseLogs = allLogs.filter((log: any) => log.complaint_id === id);
        const sortedLogs = caseLogs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setLogs(sortedLogs);

        // Fetch Staff
        setStaffList([{ id: 'hardcoded-admin', full_name: 'Barangay Administrator', role: 'admin' }]);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Failed to load complaint details');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !complaint) return;

    setIsUpdating(true);
    try {
      const updates: any = {
        status: newStatus,
        priority: newPriority,
        assigned_to: assignedTo,
      };

      const assignedStaff = staffList.find(s => s.id === assignedTo);
      if (assignedStaff) {
        updates.assigned_to_name = assignedStaff.full_name;
      }

      updateComplaint(id, updates);

      // Log the action
      const logAction = `Updated status to ${newStatus}, priority to ${newPriority}${assignedTo ? `, assigned to ${updates.assigned_to_name}` : ''}`;
      addAuditLog({
        action: 'Case Update',
        details: remarks || logAction,
        user: profile?.full_name || 'Admin',
        complaint_id: id,
      } as any);

      setComplaint({ ...complaint, ...updates });
      setRemarks('');
      toast.success('Case updated successfully');
      
      // Refresh logs
      const allLogs = getAuditLogs();
      const caseLogs = allLogs.filter((log: any) => log.complaint_id === id);
      const sortedLogs = caseLogs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setLogs(sortedLogs);
    } catch (error) {
      console.error('Error updating case:', error);
      toast.error('Failed to update case');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-20">
        <Loader2 className="w-10 h-10 animate-spin text-maroon-900" />
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="text-center p-20">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold">Complaint Not Found</h2>
        <Link to="/admin/complaints" className="text-maroon-900 hover:underline mt-4 inline-block">Back to List</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <Link to="/admin/complaints" className="flex items-center gap-2 text-slate-500 hover:text-maroon-900 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Complaints
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 uppercase tracking-widest">Reference Number</span>
          <span className="font-mono font-bold text-maroon-900 bg-white px-3 py-1 rounded border border-slate-200">{complaint.reference_number}</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Incident Details Card */}
          <div className="card">
            <div className="bg-maroon-900 text-white px-8 py-4 flex justify-between items-center">
              <h3 className="font-bold flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" />
                Incident Report
              </h3>
              <span className="text-xs bg-white/20 px-3 py-1 rounded-full uppercase tracking-widest">
                {complaint.incident_type}
              </span>
            </div>
            <div className="p-8 space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Resident Information</p>
                    <p className="font-bold text-lg">{complaint.resident_name}</p>
                    <p className="text-sm text-slate-600">{complaint.resident_address}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Incident Location</p>
                    <div className="flex items-center gap-2 text-slate-700">
                      <MapPin className="w-4 h-4 text-slate-400" />
                      <p className="font-medium">{complaint.location}</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Incident Date & Time</p>
                    <div className="flex items-center gap-2 text-slate-700">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      <p className="font-medium">
                        {complaint.incident_date_time ? format(new Date(complaint.incident_date_time), 'PPP p') : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Description</p>
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 italic text-slate-700 leading-relaxed">
                    "{complaint.description}"
                  </div>
                </div>
              </div>

              {complaint.image_url && (
                <div className="pt-8 border-t border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">Attached Evidence</p>
                  <a href={complaint.image_url} target="_blank" rel="noreferrer" className="group relative inline-block">
                    <img 
                      src={complaint.image_url} 
                      alt="Evidence" 
                      className="rounded-xl max-h-80 w-auto border border-slate-200 shadow-sm group-hover:opacity-90 transition-opacity"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-maroon-900/80 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm">
                        <ExternalLink className="w-4 h-4" /> View Full Size
                      </div>
                    </div>
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Activity Logs */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-maroon-900 flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Activity History
            </h3>
            <div className="card p-8">
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-100"></div>
                <div className="space-y-8 relative">
                  {logs.map((log) => (
                    <div key={log.id} className="flex items-start gap-6">
                      <div className="w-12 h-12 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center z-10 shrink-0">
                        <User className="w-5 h-5 text-slate-400" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-bold text-maroon-900">{log.action}</p>
                            <p className="text-xs text-slate-500">by {log.user}</p>
                          </div>
                          <p className="text-xs text-slate-400">
                            {log.timestamp ? format(new Date(log.timestamp), 'MMM dd, p') : 'Just now'}
                          </p>
                        </div>
                        <p className="mt-2 text-sm text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                          {log.details}
                        </p>
                      </div>
                    </div>
                  ))}
                  {logs.length === 0 && (
                    <div className="text-center py-8 text-slate-400">
                      No activity logs yet for this case.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-8">
          {/* Case Management Card */}
          <div className="card p-8">
            <h3 className="text-lg font-bold text-maroon-900 mb-6">Case Management</h3>
            <form onSubmit={handleUpdate} className="space-y-6">
              <div>
                <label className="label">Update Status</label>
                <select 
                  className="input"
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Verified">Verified</option>
                  <option value="Assigned">Assigned</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div>
                <label className="label">Priority Level</label>
                <select 
                  className="input"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value)}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div>
                <label className="label">Assign to Staff</label>
                <select 
                  className="input"
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                >
                  <option value="">Unassigned</option>
                  {staffList.map(staff => (
                    <option key={staff.id} value={staff.id}>{staff.full_name} ({staff.role})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label">Internal Remarks</label>
                <textarea 
                  className="input min-h-[100px]"
                  placeholder="Add notes or remarks about this update..."
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
              </div>

              <button 
                type="submit" 
                disabled={isUpdating}
                className="btn btn-primary w-full py-3"
              >
                {isUpdating ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Update Case
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quick Stats Card */}
          <div className="card p-6 bg-maroon-900 text-white">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Case Summary</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-sm text-slate-300">Submitted</span>
                <span className="text-sm font-medium">
                  {complaint.created_at ? format(new Date(complaint.created_at), 'MMM dd, yyyy') : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-sm text-slate-300">Current Status</span>
                <span className={cn(
                  "text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest",
                  complaint.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                  complaint.status === 'Verified' ? 'bg-blue-100 text-blue-700' :
                  complaint.status === 'Assigned' ? 'bg-purple-100 text-purple-700' :
                  'bg-green-100 text-green-700'
                )}>
                  {complaint.status}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-sm text-slate-300">Assigned To</span>
                <span className="text-sm font-medium">{complaint.assigned_to_name || 'None'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetail;
