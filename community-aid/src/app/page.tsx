import Link from 'next/link';
import { AlertTriangle, Activity, Shield, ArrowRight, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-red-500 selection:text-white">
      
      {/* Navigation Bar */}
      <nav className="p-6 flex justify-between items-center max-w-6xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
            <AlertTriangle size={20} className="text-white" />
          </div>
          Community<span className="text-red-500">Aid</span>
        </div>
        
        {/* LINKS SECTION */}
        <div className="flex gap-6 text-sm font-medium text-slate-400">
          <Link href="/dashboard" className="hover:text-white transition-colors">Live Command</Link>
          <Link href="/volunteers" className="hover:text-white transition-colors text-blue-400">Volunteers</Link> {/* NEW LINK */}
          <Link href="/about" className="hover:text-white transition-colors">Resources</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto mt-16 px-6 text-center">
        
        <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide text-red-400 mb-8 animate-pulse">
          <span className="w-2 h-2 bg-red-500 rounded-full"></span>
          System Active: Monitoring
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
          See Something. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
            Save a Life.
          </span>
        </h1>
        
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12">
          Crowd sourced crisis management. Report hazards, dispatch volunteers, and coordinate relief efforts in real-time.
        </p>

        {/* Action Buttons - NOW WITH 3 OPTIONS */}
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          
          {/* 1. Report */}
          <Link 
            href="/report" 
            className="w-full md:w-auto px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-red-900/20"
          >
            <AlertTriangle size={20} />
            Report Incident
          </Link>
          
          {/* 2. Dashboard */}
          <Link 
            href="/dashboard" 
            className="w-full md:w-auto px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 border border-slate-700 transition-all"
          >
            <Activity size={20} />
            Command Center
          </Link>

          {/* 3. Volunteers (NEW) */}
          <Link 
            href="/volunteers" 
            className="w-full md:w-auto px-8 py-4 bg-blue-900/30 hover:bg-blue-900/50 text-blue-200 font-bold rounded-xl flex items-center justify-center gap-2 border border-blue-800/50 transition-all"
          >
            <Users size={20} />
            Volunteer Corp
          </Link>

        </div>

        {/* Trust Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 text-left border-t border-slate-800 pt-12 opacity-60 hover:opacity-100 transition-opacity">
          <div className="space-y-3">
            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-blue-400">
              <Activity size={20} />
            </div>
            <h3 className="font-bold text-lg">Real-Time Tracking</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Incidents are updated instantly across the network.
            </p>
          </div>
          
          <div className="space-y-3">
            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-green-400">
              <Shield size={20} />
            </div>
            <h3 className="font-bold text-lg">Smart Dispatch</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Automatically match nearby volunteers to specific needs.
            </p>
          </div>

          <div className="space-y-3">
            <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-purple-400">
              <ArrowRight size={20} />
            </div>
            <h3 className="font-bold text-lg">Direct Action</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Connects victims directly with aid organizations.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
