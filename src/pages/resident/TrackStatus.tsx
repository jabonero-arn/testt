import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { getComplaints } from '../../lib/storage';
import { ShieldAlert, ArrowLeft, Search, Loader2, Clock, CheckCircle2, AlertCircle, UserCheck } from 'lucide-react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'motion/react';

const TrackStatus: React.FC = () => {
  const [refNumber, setRefNumber] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [report, setReport] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refNumber.trim()) return;

    setIsSearching(true);
    setError(null);
    setReport(null);

    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const complaints = getComplaints();
      const found = complaints.find(c => c.reference_number === refNumber.trim().toUpperCase());

      if (!found) {
        setError('No report found with this reference number. Please check and try again.');
      } else {
        setReport(found);
      }
    } catch (err) {
      console.error('Error searching report:', err);
      setError('An error occurred while searching. Please try again later.');
    } finally {
      setIsSearching(false);
    }
  };

  const steps = [
    { id: 'Pending', label: 'Report Received', icon: Clock, color: 'text-slate-400', bg: 'bg-slate-100' },
    { id: 'Verified', label: 'Verified by Official', icon: AlertCircle, color: 'text-blue-500', bg: 'bg-blue-100' },
    { id: 'Assigned', label: 'Assigned to Staff', icon: UserCheck, color: 'text-purple-500', bg: 'bg-purple-100' },
    { id: 'Resolved', label: 'Case Resolved', icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-100' },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === report?.status);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-maroon-900 text-white py-4 px-4 md:px-8 shadow-md sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link to="/" className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-6 h-6" />
            <h1 className="text-xl font-display font-bold">Track Report Status</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-12 px-4">
        <div className="card p-8 mb-8">
          <h2 className="text-2xl font-display font-bold mb-6">Enter Reference Number</h2>
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-grow relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input 
                type="text"
                value={refNumber}
                onChange={(e) => setRefNumber(e.target.value)}
                className="input pl-12 h-14 text-lg font-mono uppercase"
                placeholder="BRGY-20260406-XXXX"
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={isSearching}
              className="btn btn-primary h-14 px-8 text-lg"
            >
              {isSearching ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Search'}
            </button>
          </form>
          {error && <p className="text-red-500 mt-4 flex items-center gap-2"><AlertCircle className="w-4 h-4" /> {error}</p>}
        </div>

        <AnimatePresence mode="wait">
          {report && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Status Stepper */}
              <div className="card p-8">
                <h3 className="text-xl font-bold mb-8">Case Progress</h3>
                <div className="relative">
                  {/* Vertical Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200"></div>
                  
                  <div className="space-y-12 relative">
                    {steps.map((step, index) => {
                      const isCompleted = index <= currentStepIndex;
                      const isActive = index === currentStepIndex;
                      const Icon = step.icon;

                      return (
                        <div key={step.id} className="flex items-start gap-6">
                          <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${isCompleted ? step.bg : 'bg-white border-2 border-slate-200'}`}>
                            <Icon className={`w-6 h-6 ${isCompleted ? step.color : 'text-slate-300'}`} />
                            {isCompleted && !isActive && (
                              <div className="absolute -right-1 -bottom-1 bg-green-500 rounded-full p-0.5 border-2 border-white">
                                <CheckCircle2 className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </div>
                          <div className="pt-2">
                            <h4 className={`font-bold ${isCompleted ? 'text-maroon-900' : 'text-slate-400'}`}>
                              {step.label}
                            </h4>
                            {isActive && (
                              <p className="text-sm text-slate-500 mt-1">Current status of your report.</p>
                            )}
                            {isCompleted && !isActive && (
                              <p className="text-sm text-slate-400 mt-1">Completed</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Report Details */}
              <div className="card overflow-hidden">
                <div className="bg-maroon-900 text-white px-8 py-4 flex justify-between items-center">
                  <h3 className="font-bold">Report Details</h3>
                  <span className="text-xs bg-white/20 px-3 py-1 rounded-full uppercase tracking-widest">
                    {report.incident_type}
                  </span>
                </div>
                <div className="p-8 grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-widest">Resident Name</p>
                      <p className="font-medium">{report.resident_name}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-widest">Incident Location</p>
                      <p className="font-medium">{report.location}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-widest">Date & Time</p>
                      <p className="font-medium">
                        {report.incident_date_time ? format(new Date(report.incident_date_time), 'PPP p') : 'N/A'}
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Description</p>
                    <p className="text-slate-600 bg-slate-50 p-4 rounded-lg border border-slate-100 italic">
                      "{report.description}"
                    </p>
                  </div>
                </div>
                {report.image_url && (
                  <div className="px-8 pb-8">
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Attached Evidence</p>
                    <img 
                      src={report.image_url} 
                      alt="Evidence" 
                      className="rounded-lg max-h-64 w-auto border border-slate-200"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default TrackStatus;
