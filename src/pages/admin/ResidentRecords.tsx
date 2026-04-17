import React, { useEffect, useState } from 'react';
import { getComplaints } from '../../lib/storage';
import { Users, Search, Mail, Phone, MapPin, Loader2, Calendar } from 'lucide-react';
import { format } from 'date-fns';

const ResidentRecords: React.FC = () => {
  const [residents, setResidents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchResidents = async () => {
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const complaints = getComplaints();
        
        // Extract unique residents from complaints
        const uniqueResidentsMap = new Map();
        complaints.forEach(c => {
          if (!uniqueResidentsMap.has(c.resident_name)) {
            uniqueResidentsMap.set(c.resident_name, {
              id: c.resident_name,
              full_name: c.resident_name,
              address: c.resident_address,
              created_at: c.created_at,
              phone_number: c.contact_number || '',
              email: ''
            });
          }
        });
        
        setResidents(Array.from(uniqueResidentsMap.values()));
      } catch (error) {
        console.error('Error fetching residents:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchResidents();
  }, []);

  const filteredResidents = residents.filter(r => 
    r.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="card p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text"
            placeholder="Search residents by name or address..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 text-slate-500">
          <Users className="w-5 h-5" />
          <span className="text-sm font-medium">{filteredResidents.length} Residents Registered</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-400">
            <Loader2 className="w-10 h-10 animate-spin mb-4" />
            <p>Loading resident records...</p>
          </div>
        ) : (
          filteredResidents.map((resident) => (
            <div key={resident.id} className="card p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-maroon-900/10 flex items-center justify-center">
                  <Users className="text-maroon-900 w-6 h-6" />
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest">Registered</p>
                  <p className="text-xs font-medium">
                    {resident.created_at ? format(new Date(resident.created_at), 'MMM dd, yyyy') : 'N/A'}
                  </p>
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-maroon-900 mb-4">{resident.full_name}</h3>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-sm text-slate-600">
                  <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <span>{resident.address}</span>
                </div>
                {resident.phone_number && (
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{resident.phone_number}</span>
                  </div>
                )}
                {resident.email && (
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{resident.email}</span>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        {!isLoading && filteredResidents.length === 0 && (
          <div className="col-span-full py-20 text-center text-slate-500">
            No resident records found.
          </div>
        )}
      </div>
    </div>
  );
};

export default ResidentRecords;
