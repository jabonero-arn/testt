export interface Complaint {
  id: string;
  reference_number: string;
  resident_name: string;
  resident_address: string;
  contact_number?: string;
  incident_type: string;
  description: string;
  incident_date_time: string;
  location: string;
  status: string;
  priority: string;
  created_at: string;
  updates?: any[];
}

export interface AuditLog {
  id: string;
  action: string;
  details: string;
  user: string;
  timestamp: string;
}

const COMPLAINTS_KEY = 'bcirts_complaints';
const AUDIT_LOGS_KEY = 'bcirts_audit_logs';

export const getComplaints = (): Complaint[] => {
  const data = localStorage.getItem(COMPLAINTS_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveComplaint = (complaint: Omit<Complaint, 'id' | 'created_at'>): Complaint => {
  const complaints = getComplaints();
  const newComplaint: Complaint = {
    ...complaint,
    id: Math.random().toString(36).substring(2, 9),
    created_at: new Date().toISOString(),
    updates: []
  };
  complaints.push(newComplaint);
  localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
  return newComplaint;
};

export const updateComplaint = (id: string, updates: Partial<Complaint>): Complaint | null => {
  const complaints = getComplaints();
  const index = complaints.findIndex(c => c.id === id);
  if (index !== -1) {
    complaints[index] = { ...complaints[index], ...updates };
    localStorage.setItem(COMPLAINTS_KEY, JSON.stringify(complaints));
    return complaints[index];
  }
  return null;
};

export const getComplaintById = (id: string): Complaint | undefined => {
  return getComplaints().find(c => c.id === id);
};

export const getAuditLogs = (): AuditLog[] => {
  const data = localStorage.getItem(AUDIT_LOGS_KEY);
  return data ? JSON.parse(data) : [];
};

export const addAuditLog = (log: Omit<AuditLog, 'id' | 'timestamp'>): void => {
  const logs = getAuditLogs();
  logs.push({
    ...log,
    id: Math.random().toString(36).substring(2, 9),
    timestamp: new Date().toISOString()
  });
  localStorage.setItem(AUDIT_LOGS_KEY, JSON.stringify(logs));
};
