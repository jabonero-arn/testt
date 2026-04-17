/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import ResidentPortal from './pages/resident/ResidentPortal';
import SubmitReport from './pages/resident/SubmitReport';
import TrackStatus from './pages/resident/TrackStatus';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/Dashboard';
import ComplaintsList from './pages/admin/ComplaintsList';
import ComplaintDetail from './pages/admin/ComplaintDetail';
import ResidentRecords from './pages/admin/ResidentRecords';
import AuditLogs from './pages/admin/AuditLogs';
import Login from './pages/admin/Login';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Resident Portal */}
          <Route path="/" element={<ResidentPortal />} />
          <Route path="/submit" element={<SubmitReport />} />
          <Route path="/track" element={<TrackStatus />} />
          
          {/* Admin Dashboard */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="complaints" element={<ComplaintsList />} />
            <Route path="complaints/:id" element={<ComplaintDetail />} />
            <Route path="residents" element={<ResidentRecords />} />
            <Route path="logs" element={<AuditLogs />} />
          </Route>
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster position="top-right" />
      </Router>
    </AuthProvider>
  );
}

