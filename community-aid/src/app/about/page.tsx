'use client';

import Link from 'next/link';
import { ArrowLeft, Phone, FileText, ExternalLink, ShieldPlus, Flame, CloudRain } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-10">
          <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold mb-6 transition-colors">
            <ArrowLeft size={18} /> Back to Home
          </Link>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Emergency Resources</h1>
          <p className="text-lg text-slate-500">Verified hotlines and safety protocols.</p>
        </div>

        {/* SECTION 1: HOTLINES (Tap to Call) */}
        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <a href="tel:100" className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-red-300 hover:shadow-md transition-all group">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-4 group-hover:scale-110 transition-transform">
              <ShieldPlus size={20} />
            </div>
            <div className="font-bold text-slate-900 text-lg">Police Control</div>
            <div className="text-slate-400 text-sm mb-2">Immediate Intervention</div>
            <div className="text-2xl font-black text-slate-800 group-hover:text-red-600">100</div>
          </a>

          <a href="tel:101" className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-orange-300 hover:shadow-md transition-all group">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-4 group-hover:scale-110 transition-transform">
              <Flame size={20} />
            </div>
            <div className="font-bold text-slate-900 text-lg">Fire & Rescue</div>
            <div className="text-slate-400 text-sm mb-2">Hazards & Traps</div>
            <div className="text-2xl font-black text-slate-800 group-hover:text-orange-600">101</div>
          </a>

          <a href="tel:108" className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all group">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
              <Phone size={20} />
            </div>
            <div className="font-bold text-slate-900 text-lg">Ambulance</div>
            <div className="text-slate-400 text-sm mb-2">Medical Emergency</div>
            <div className="text-2xl font-black text-slate-800 group-hover:text-blue-600">108</div>
          </a>
        </div>

        {/* SECTION 2: ACTION GUIDES */}
        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <FileText size={20} className="text-slate-400" /> Standard Operating Protocols
        </h2>
        
        <div className="space-y-4">
            {/* Card 1 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
                <div className="bg-orange-50 p-4 rounded-lg flex items-center justify-center shrink-0 text-orange-600">
                    <Flame size={32} />
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Fire Evacuation</h3>
                    <ul className="space-y-2 text-slate-600 text-sm marker:text-orange-500 list-disc pl-4">
                        <li>Stay low to the ground to avoid smoke inhalation.</li>
                        <li>Check doors for heat with the back of your hand before opening.</li>
                        <li>Do not use elevators. Use stairs only.</li>
                        <li>If trapped, seal door gaps with wet cloth.</li>
                    </ul>
                </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow">
                <div className="bg-blue-50 p-4 rounded-lg flex items-center justify-center shrink-0 text-blue-600">
                    <CloudRain size={32} />
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-lg text-slate-900 mb-2">Flood Protocol</h3>
                    <ul className="space-y-2 text-slate-600 text-sm marker:text-blue-500 list-disc pl-4">
                        <li>Disconnect electrical appliances immediately.</li>
                        <li>Move to the highest floor or roof if water rises.</li>
                        <li>Do not walk through moving water (6 inches can knock you down).</li>
                        <li>Keep a "Go-Bag" ready with documents and medicine.</li>
                    </ul>
                </div>
            </div>
        </div>

        {/* SECTION 3: EXTERNAL LINKS */}
        <div className="mt-12 p-6 bg-slate-900 rounded-2xl text-center">
            <h3 className="text-white font-bold text-lg mb-2">Need Government Aid?</h3>
            <p className="text-slate-400 text-sm mb-6">Official disaster management portals.</p>
            <div className="flex flex-wrap justify-center gap-3">
                <a href="https://ndma.gov.in" target="_blank" className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2">
                    NDMA Official <ExternalLink size={14} />
                </a>
                <a href="#" className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2">
                    Relief Fund <ExternalLink size={14} />
                </a>
            </div>
        </div>

      </div>
    </div>
  );
}
