'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../../utils/supabase';
import Link from 'next/link';
import { ArrowLeft, Users, UserPlus, Phone, Shield, Circle } from 'lucide-react';

export default function VolunteerPage() {
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [formData, setFormData] = useState({ name: '', role: 'General Aid', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Load Volunteers
  useEffect(() => {
    const fetchVolunteers = async () => {
      const { data } = await supabase
        .from('volunteers')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (data) setVolunteers(data);
    };

    fetchVolunteers();

    // Real-time Listener (Backup)
    const channel = supabase.channel('volunteers_realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'volunteers' }, (payload) => {
        // Only update if we haven't already done it manually (prevents duplicates)
        if (payload.eventType === 'INSERT') {
             setVolunteers((prev) => {
                 // Check if this ID already exists (from our manual add)
                 if (prev.find(v => v.id === payload.new.id)) return prev;
                 return [payload.new, ...prev];
             });
        } else if (payload.eventType === 'UPDATE') {
             setVolunteers((prev) => prev.map(v => v.id === payload.new.id ? payload.new : v));
        }
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  // 2. Add Volunteer (NOW INSTANT)
  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // A. Insert and ask for the data back immediately
    const { data, error } = await supabase
        .from('volunteers')
        .insert([formData])
        .select()
        .single();
    
    setIsSubmitting(false);

    if (error) {
      alert(`Error: ${error.message}`);
    } else if (data) {
      // B. CRITICAL FIX: Manually add the new person to the screen RIGHT NOW
      setVolunteers((currentList) => [data, ...currentList]);
      
      // Reset form
      setFormData({ name: '', role: 'General Aid', phone: '' });
    }
  };

  // 3. Toggle Status (ALREADY INSTANT)
  const toggleStatus = async (id: number, currentStatus: string) => {
    const newStatus = currentStatus === 'Available' ? 'Deployed' : 'Available';
    
    // Update Screen First
    setVolunteers(prev => prev.map(v => 
        v.id === id ? { ...v, status: newStatus } : v
    ));

    // Update DB Second
    await supabase.from('volunteers').update({ status: newStatus }).eq('id', id);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
              <Users className="text-blue-600" /> Volunteer Command
            </h1>
            <p className="text-slate-500">Manage personnel and deployment status.</p>
          </div>
          <Link href="/" className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-100 font-medium flex items-center gap-2">
            <ArrowLeft size={16} /> Back
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Form */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit">
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <UserPlus size={20} className="text-slate-400" /> Register New
            </h2>
            <form onSubmit={handleJoin} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-slate-400">Full Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-3 bg-slate-50 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="e.g. John Doe"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-slate-400">Skill / Role</label>
                <select 
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  className="w-full p-3 bg-slate-50 rounded-lg border border-slate-200 outline-none"
                >
                  <option>General Aid</option>
                  <option>Medical / Nurse</option>
                  <option>Driver (4x4)</option>
                  <option>Search & Rescue</option>
                  <option>Heavy Lifter</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-slate-400">Contact</label>
                <input 
                  type="text" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full p-3 bg-slate-50 rounded-lg border border-slate-200 outline-none"
                  placeholder="Phone Number"
                  required
                />
              </div>
              <button 
                disabled={isSubmitting}
                className="w-full py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-all flex justify-center items-center gap-2"
              >
                {isSubmitting ? 'Adding...' : 'Add to Roster'}
              </button>
            </form>
          </div>

          {/* List */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Shield size={20} className="text-slate-400" /> Active Roster ({volunteers.length})
            </h2>

            {volunteers.length === 0 && (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300 text-slate-400">
                No volunteers registered yet.
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              {volunteers.map((vol) => (
                <div key={vol.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all group relative overflow-hidden">
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${vol.status === 'Available' ? 'bg-green-500' : 'bg-orange-500'}`}></div>
                  
                  <div className="flex justify-between items-start mb-2 pl-2">
                    <div>
                      <h3 className="font-bold text-slate-800">{vol.name}</h3>
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{vol.role}</span>
                    </div>
                    <button 
                      onClick={() => toggleStatus(vol.id, vol.status)}
                      className={`text-xs font-bold px-2 py-1 rounded-full border flex items-center gap-1 transition-all ${
                        vol.status === 'Available' 
                          ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' 
                          : 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100'
                      }`}
                    >
                      <Circle size={8} fill="currentColor" /> {vol.status}
                    </button>
                  </div>

                  <div className="pl-2 pt-2 border-t border-slate-50 mt-3 flex items-center text-slate-400 text-sm gap-2">
                    <Phone size={14} /> {vol.phone}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
