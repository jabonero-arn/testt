import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, FileText, Search, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const ResidentPortal: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-maroon-900 text-white py-6 px-4 md:px-8 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-lg">
              <ShieldAlert className="text-maroon-900 w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold leading-tight">BARANGAY ONLINE SUMBONG</h1>
              <p className="text-xs text-slate-300 uppercase tracking-widest">Barangay Incident Tracking</p>
            </div>
          </div>
          <Link to="/admin/login" className="text-sm font-medium hover:text-slate-300 transition-colors">
            Official Login
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col">
        <section className="relative py-20 px-4 overflow-hidden flex-grow flex items-center justify-center">
          <div className="absolute inset-0 -z-10">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/b/b5/Cebu_city_skyline_2025.jpg" 
              alt="Mandaue City Hall Background" 
              className="absolute inset-0 w-full h-full object-cover object-[75%_center]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-white/40"></div>
          </div>
          
          <div className="max-w-4xl mx-auto text-center text-maroon-900">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold mb-6"
            >
              Your Safety is Our Priority
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-800 mb-12 max-w-2xl mx-auto font-medium drop-shadow-sm"
            >
              Report incidents, file complaints, and track their progress in real-time. Together, we build a safer barangay.
            </motion.p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Link to="/submit" className="btn btn-primary bg-maroon-900 text-white hover:bg-maroon-800 text-lg px-8 py-4 w-full sm:w-auto flex items-center gap-2 shadow-lg">
                  <FileText className="w-5 h-5" />
                  Submit a Report
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Link to="/track" className="btn btn-secondary bg-white/80 backdrop-blur-sm text-maroon-900 border-maroon-900 hover:bg-white text-lg px-8 py-4 w-full sm:w-auto flex items-center gap-2 shadow-lg">
                  <Search className="w-5 h-5" />
                  Track Status
                </Link>
              </motion.div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="text-slate-400 py-12 px-4 border-t border-slate-800 bg-maroon-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-6 h-6" />
            <span className="font-display font-bold text-white tracking-tight">SUMBONG</span>
          </div>
          <p className="text-sm">© 2026 Barangay Complaint and Incident Reporting and Tracking System. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ResidentPortal;
