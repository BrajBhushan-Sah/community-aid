'use client';

import { useState, useEffect } from 'react';
import { supabase } from '../../utils/supabase';
import { Send, AlertTriangle, CheckCircle, ArrowLeft, Zap, Siren, ShieldAlert } from 'lucide-react';
import Link from 'next/link';

export default function ReportPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [aiReason, setAiReason] = useState(''); 
  
  const [formData, setFormData] = useState({
    category: 'Medical Emergency',
    description: '',
    urgency: 5,
  });

  // --- THE "ZERO-TOLERANCE" ENGINE ---
  useEffect(() => {
    const text = formData.description.toLowerCase();
    if (!text && formData.description.length === 0) return;

    let score = 1;
    let reason = "";
    let override = false;

    // Helper: Negation Check (e.g., "not dead" should not trigger "dead")
    const has = (word: string) => {
      const regex = new RegExp(`\\b${word}\\b`, 'i');
      const match = text.match(regex);
      if (!match) return false;
      const index = match.index || 0;
      const precedingText = text.substring(Math.max(0, index - 25), index);
      const negations = ['not', 'no', "don't", "doesn't", 'without', 'avoid', 'prevention'];
      return !negations.some(neg => precedingText.includes(neg));
    };

    // LEVEL 1: THE KILL SWITCH (Immediate 10/10)
    // These words imply immediate risk of death. Logic stops here if found.
    const defcon1 = ['unconscious', 'not breathing', 'stopped breathing', 'cardiac arrest', 'heart attack', 'stroke', 'massive bleeding', 'severed', 'gun', 'shooter', 'stabbed', 'trapped', 'crushed', 'buried', 'drowning', 'explosion', 'bomb', 'collapse'];
    
    for (const word of defcon1) {
        if (has(word)) {
            setFormData(prev => ({ ...prev, urgency: 10 }));
            setAiReason(`CRITICAL PROTOCOL: "${word}" detected.`);
            return; // STOP THE FUNCTION
        }
    }

    // LEVEL 2: HIGH THREAT (Base 8)
    const defcon2 = ['fire', 'flames', 'burning', 'flood', 'broken bone', 'fracture', 'head injury', 'assault', 'attack', 'robbery', 'knife', 'weapon', 'gas leak', 'electric shock', 'poison', 'suicide'];
    if (defcon2.some(w => has(w))) {
        score = 8;
        reason = "HIGH THREAT: Physical danger detected.";
        override = true;
    }

    // LEVEL 3: VULNERABILITY AMPLIFIER (+2 Boost)
    // If victims are vulnerable, urgency increases regardless of the issue.
    const vulnerable = ['baby', 'infant', 'child', 'kid', 'pregnant', 'elderly', 'old', 'disabled', 'handicapped'];
    if (vulnerable.some(w => has(w))) {
        score += 2;
        if (!reason) reason = "VULNERABLE POPULATION: Priority Increased.";
        else reason += " (Vulnerable Victim)";
    }

    // LEVEL 4: URGENT NEEDS (Base 5)
    if (!override && score < 5) {
        const needs = ['sick', 'fever', 'pain', 'bleeding', 'cut', 'wound', 'lost', 'stuck', 'water', 'food', 'starving', 'thirsty', 'cold', 'freezing', 'heat', 'shelter', 'medicine'];
        if (needs.some(w => has(w))) {
            score = Math.max(score, 5);
            reason = "URGENT: Medical/Supply need identified.";
        }
    }

    // LEVEL 5: INTENSIFIERS (+1 Boost)
    const intense = ['very', 'extremely', 'severe', 'massive', 'huge', 'lot', 'many', 'everyone', 'all', 'quickly', 'fast', 'immediately', 'now'];
    if (intense.some(w => text.includes(w))) {
        score += 1;
    }

    // FINAL CLAMP (1-10)
    const finalScore = Math.min(10, Math.max(1, score));

    if (finalScore !== formData.urgency) {
        setFormData(prev => ({ ...prev, urgency: finalScore }));
        setAiReason(reason || "Routine report.");
    }

  }, [formData.description]); 
  // ---------------------------------------------------------

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { error } = await supabase.from('issues').insert([{
      category: formData.category,
      description: formData.description,
      urgency_score: formData.urgency,
      status: 'open',
    }]);

    setIsSubmitting(false);
    if (error) alert('Error sending report.');
    else setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full border-t-4 border-green-500">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="text-green-600" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Report Received</h2>
          <div className="bg-slate-50 rounded-lg p-4 mb-6 border border-slate-200">
            <p className="text-xs text-slate-500 uppercase font-bold mb-1">AI Risk Assessment</p>
            <div className={`flex items-center justify-center gap-2 text-3xl font-black ${formData.urgency >= 8 ? 'text-red-600' : 'text-slate-900'}`}>
                {formData.urgency}/10
            </div>
          </div>
          <Link href="/dashboard" className="block w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-all">
            View Live Feed
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex items-center justify-center">
      <div className="max-w-lg w-full">
        
        <Link href="/" className="flex items-center gap-2 text-slate-500 mb-6 font-medium hover:text-slate-900 transition-colors">
          <ArrowLeft size={20} /> Cancel
        </Link>

        <form onSubmit={handleSubmit} className={`bg-white p-8 rounded-2xl shadow-lg space-y-6 border-t-8 transition-colors duration-500 ${
             formData.urgency === 10 ? 'border-red-600' : 'border-transparent'
        }`}>
          
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-3 rounded-lg transition-colors duration-300 ${formData.urgency >= 8 ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-900'}`}>
               {formData.urgency >= 9 ? <Siren size={24} className="animate-pulse" /> : <ShieldAlert size={24} />}
            </div>
            <div>
                <h1 className="text-2xl font-bold text-slate-900">New Report</h1>
                <p className="text-xs text-slate-400">AI Protocol: ACTIVE</p>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Situation</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-red-500 font-medium text-slate-700"
            >
              <option>Medical Emergency</option>
              <option>Fire / Hazard</option>
              <option>Trapped Person</option>
              <option>Food / Water Needed</option>
              <option>Infrastructure Damage</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Description</label>
            <textarea
              placeholder="Describe the situation..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-red-500 h-32 resize-none placeholder:text-slate-400"
              required
            />
          </div>

          {/* AI METER */}
          <div className={`p-4 rounded-xl border transition-all duration-300 ${
              formData.urgency >= 9 ? 'bg-red-50 border-red-300 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 
              formData.urgency >= 7 ? 'bg-orange-50 border-orange-200' : 'bg-slate-50 border-slate-200'
            }`}>
            
            <div className="flex justify-between items-end mb-4">
              <label className="block text-xs font-bold text-slate-500 uppercase flex items-center gap-2">
                  {aiReason && <Zap size={14} className="text-blue-600 fill-blue-600" />}
                  Threat Level
              </label>
              <span className={`text-3xl font-black transition-colors duration-300 ${
                formData.urgency >= 8 ? 'text-red-600' : 
                formData.urgency >= 5 ? 'text-orange-500' : 
                'text-green-600'
              }`}>
                {formData.urgency}<span className="text-lg text-slate-400">/10</span>
              </span>
            </div>
            
            <input 
              type="range" 
              min="1" 
              max="10" 
              step="1"
              value={formData.urgency}
              onChange={(e) => setFormData({ ...formData, urgency: parseInt(e.target.value) })}
              className={`w-full h-2 rounded-lg appearance-none cursor-pointer transition-all ${
                formData.urgency >= 8 ? 'bg-red-200 accent-red-600' : 
                formData.urgency >= 5 ? 'bg-orange-200 accent-orange-500' : 'bg-green-200 accent-green-600'
              }`}
            />
            
            {/* AI REASON BADGE */}
            <div className="mt-3 h-6"> 
                {aiReason && (
                    <div className={`flex items-center gap-2 text-xs font-bold animate-in fade-in slide-in-from-top-2 ${
                        formData.urgency >= 8 ? 'text-red-700' : 'text-slate-600'
                    }`}>
                        {aiReason}
                    </div>
                )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg ${
                formData.urgency >= 9 ? 'bg-red-600 hover:bg-red-700 shadow-red-200 animate-pulse' : 
                formData.urgency >= 7 ? 'bg-orange-600 hover:bg-orange-700 shadow-orange-200' :
                'bg-slate-900 hover:bg-slate-800 shadow-slate-200'
            }`}
          >
            {isSubmitting ? 'Sending...' : 'SUBMIT REPORT'}
            {!isSubmitting && <Send size={18} />}
          </button>

        </form>
      </div>
    </div>
  );
}
