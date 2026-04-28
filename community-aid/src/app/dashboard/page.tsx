'use client';

import { useEffect, useState } from 'react';
import { supabase } from '../../utils/supabase';
import Link from 'next/link';
import { ArrowLeft, Zap, CheckCircle, User, Shield, AlertOctagon } from 'lucide-react';

export default function Dashboard() {
  const [issues, setIssues] = useState<any[]>([]);
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [dispatchMode, setDispatchMode] = useState<number | null>(null); 
  const [filter, setFilter] = useState('active');

  // 1. LOAD DATA
  useEffect(() => {
    const fetchData = async () => {
      const { data: issueData } = await supabase.from('issues').select('*').order('created_at', { ascending: false });
      if (issueData) setIssues(issueData);

      const { data: volData } = await supabase.from('volunteers').select('*').eq('status', 'Available');
      if (volData) setVolunteers(volData);
    };

    fetchData();

    // Real-Time Listener
    const channel = supabase.channel('dispatch_center')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'issues' }, (payload) => {
        if (payload.eventType === 'INSERT') setIssues(prev => [payload.new, ...prev]);
        if (payload.eventType === 'UPDATE') setIssues(prev => prev.map(i => i.id === payload.new.id ? payload.new : i));
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  // 2. THE ENGINE (INSTANT UPDATE FIX)
  const handleDispatch = async (issueId: number, volunteer: any) => {
    setDispatchMode(null); // Close menu

    // A. Update UI INSTANTLY (Optimistic Update)
    // 1. Mark issue as In Progress
    setIssues(prev => prev.map(i => 
        i.id === issueId ? { ...i, status: 'in_progress', responder_name: volunteer.name } : i
    ));
    // 2. Remove Volunteer from the Available list (So they can't be picked again)
    setVolunteers(prev => prev.filter(v => v.id !== volunteer.id));

    // B. Update Database (Background)
    await supabase.from('issues').update({
      status: 'in_progress',
      responder_name: volunteer.name,
      responder_id: volunteer.id
    }).eq('id', issueId);

    await supabase.from('volunteers').update({ status: 'Deployed' }).eq('id', volunteer.id);
  };

  const markResolved = async (id: number) => {
    // Optimistic Update
    setIssues(prev => prev.map(i => i.id === id ? { ...i, status: 'resolved' } : i));
    await supabase.from('issues').update({ status: 'resolved' }).eq('id', id);
  };

  const visibleIssues = issues.filter(i => 
    filter === 'active' ? i.status !== 'resolved' : i.status === 'resolved'
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
             <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
                <Shield className="text-blue-600" /> Command Center
             </h1>
             <p className="text-slate-500">
                Units Available: <span className="font-bold text-green-600">{volunteers.length}</span>
             </p>
          </div>
          <div className="flex gap-2">
             <Link href="/" className="px-4 py-2 bg-white border rounded-lg text-slate-600 font-bold text-sm">Home</Link>
             <button onClick={() => setFilter('active')} className={`px-4 py-2 rounded-lg font-bold text-sm ${filter === 'active' ? 'bg-slate-900 text-white' : 'bg-white text-slate-500'}`}>Active</button>
             <button onClick={() => setFilter('resolved')} className={`px-4 py-2 rounded-lg font-bold text-sm ${filter === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-white text-slate-500'}`}>Resolved</button>
          </div>
        </div>

        {/* Feed */}
        <div className="space-y-4">
          {visibleIssues.map((issue) => (
            <div key={issue.id} className={`p-6 rounded-xl border transition-all ${
                issue.status === 'in_progress' ? 'bg-blue-50 border-blue-200' : 'bg-white border-slate-200 shadow-sm'
            }`}>
                
                {/* Top Row */}
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                        <span className="px-2 py-1 bg-slate-200 text-slate-600 rounded text-xs font-bold uppercase">{issue.category}</span>
                        
                        {issue.status === 'in_progress' && (
                            <span className="flex items-center gap-1 px-2 py-1 bg-blue-200 text-blue-800 rounded text-xs font-bold animate-pulse">
                                <Zap size={12} fill="currentColor" /> Unit: {issue.responder_name}
                            </span>
                        )}
                    </div>

                    <div className="relative flex items-center gap-2">
                        
                        {/* Dispatch Button */}
                        {issue.status === 'open' && (
                            <button 
                                onClick={() => setDispatchMode(dispatchMode === issue.id ? null : issue.id)}
                                className="flex items-center gap-2 px-3 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800"
                            >
                                <Zap size={14} /> DISPATCH
                            </button>
                        )}

                        {/* Resolve Button */}
                        {(issue.status === 'open' || issue.status === 'in_progress') && (
                            <button 
                                onClick={() => markResolved(issue.id)}
                                className="p-2 text-slate-400 hover:text-green-600 transition-colors"
                                title="Mark Resolved"
                            >
                                <CheckCircle size={20} />
                            </button>
                        )}

                        {/* DROPDOWN MENU */}
                        {dispatchMode === issue.id && (
                            <div className="absolute right-0 top-10 w-64 bg-white shadow-xl rounded-xl border border-slate-200 z-10 p-2">
                                <div className="text-xs font-bold text-slate-400 px-2 py-1 uppercase">Select Unit</div>
                                {volunteers.length === 0 ? (
                                    <div className="p-2 text-sm text-red-500">No units available.</div>
                                ) : (
                                    volunteers.map(vol => (
                                        <button 
                                            key={vol.id}
                                            onClick={() => handleDispatch(issue.id, vol)}
                                            className="w-full text-left p-2 hover:bg-slate-50 rounded-lg flex items-center gap-2 text-sm font-bold text-slate-700"
                                        >
                                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                            {vol.name} <span className="text-slate-400 font-normal">({vol.role})</span>
                                        </button>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex justify-between items-end">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">{issue.description}</h3>
                        <p className="text-xs text-slate-400 mt-1">{new Date(issue.created_at).toLocaleString()}</p>
                    </div>
                    <div className="text-red-600 font-black text-xl flex items-center gap-1">
                        <AlertOctagon size={18} /> {issue.urgency_score}
                    </div>
                </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
