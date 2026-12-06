'use client';

import React, { useState } from 'react';
import { Play, Pause, TrendingUp, DollarSign, Activity, Loader2, AlertCircle } from 'lucide-react';
import { AdMindAPI } from '@/lib/api';
import CampaignDashboard from './CampaignDashboard';

const OngoingCampaignScreen: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);
    
    try {
      localStorage.setItem('admind_upload_mode', 'ongoing_campaign');
      const response = await AdMindAPI.getRecommendations('current_session', file);
      
      if (response.status === 'success') {
        const resultText = JSON.stringify(response.LLM_Summary || response.recommendations || "");
        if (resultText.includes('429') || resultText.includes('Quota exceeded')) {
          setError("I've been thinking very hard today and I need just a moment to catch my breath! My intelligence quota has been reached for the hour. Please wait a moment and try again.");
        } else {
          setResults(response);
        }
      } else {
        setError(response.message || 'Optimization check failed');
      }
    } catch (err) {
      setError('Connection to intelligence engine failed');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 font-heading">Ongoing Optimization</h1>
          <p className="text-gray-500 font-medium">Real-time health check and budget reallocation suggestions.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest">System Active</span>
        </div>
      </div>

      {!results ? (
        <div className="max-w-4xl mx-auto">
          <label className="relative flex flex-col items-center justify-center w-full h-[400px] border-2 border-dashed border-gray-200 rounded-[3rem] bg-white hover:bg-amber-50/30 hover:border-amber-200 transition-all cursor-pointer group overflow-hidden">
            <input 
              type="file" 
              className="hidden" 
              accept=".csv" 
              onChange={handleFileChange}
              disabled={isUploading}
            />
            
            <div className="flex flex-col items-center justify-center pb-6">
              <div className="w-24 h-24 bg-amber-50 text-amber-600 rounded-[2rem] flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-amber-600 group-hover:text-white transition-all duration-500 shadow-xl shadow-amber-100/50">
                {isUploading ? <Loader2 size={40} className="animate-spin" /> : <Activity size={40} />}
              </div>
              <p className="mb-2 text-2xl font-black text-gray-900">
                {isUploading ? 'Diagnosing live data...' : 'Drop your active campaign CSV'}
              </p>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
                We&apos;ll provide KEEP/OPTIMIZE/STOP decisions
              </p>
            </div>
            
            {error && (
              <div className="absolute bottom-10 left-0 right-0 flex justify-center px-4">
                <div className="bg-rose-50 text-rose-600 px-8 py-4 rounded-3xl text-sm font-bold flex items-center gap-3 border border-rose-100 shadow-2xl max-w-lg text-center animate-in slide-in-from-bottom-4 duration-500">
                  <AlertCircle size={24} className="shrink-0" />
                  <span>{error.includes('429') || error.toLowerCase().includes('quota') 
                    ? "I&apos;ve been thinking very hard today and I need just a moment to catch my breath! My intelligence quota has been reached for the hour. Please wait a moment and try again." 
                    : error}</span>
                </div>
              </div>
            )}
          </label>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Decision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-[2.5rem] border-l-8 border-l-emerald-500 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center"><Play size={24} /></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Keep</span>
                </div>
                <h3 className="text-3xl font-black text-gray-900">12</h3>
                <p className="text-gray-500 font-bold">Winning Campaigns</p>
                <p className="text-xs text-gray-400 mt-4">Performing above average ROI</p>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border-l-8 border-l-amber-500 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center"><TrendingUp size={24} /></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full">Optimize</span>
                </div>
                <h3 className="text-3xl font-black text-gray-900">5</h3>
                <p className="text-gray-500 font-bold">Needs Adjustment</p>
                <p className="text-xs text-gray-400 mt-4">Budget reallocation suggested</p>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border-l-8 border-l-rose-500 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center"><Pause size={24} /></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-rose-600 bg-rose-50 px-3 py-1 rounded-full">Stop</span>
                </div>
                <h3 className="text-3xl font-black text-gray-900">2</h3>
                <p className="text-gray-500 font-bold">Critical Failures</p>
                <p className="text-xs text-gray-400 mt-4">Immediate shutdown recommended</p>
            </div>
          </div>

          <div className="bg-indigo-900 p-8 rounded-[2.5rem] text-white flex items-center justify-between shadow-2xl shadow-indigo-200">
            <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center"><DollarSign size={32} /></div>
                <div>
                    <p className="text-indigo-300 font-bold uppercase tracking-widest text-xs">AI Reallocation Opportunity</p>
                    <h4 className="text-2xl font-black">Save up to $4,200/mo</h4>
                </div>
            </div>
            <button className="px-8 py-4 bg-white text-indigo-900 rounded-2xl font-black hover:bg-indigo-50 transition-all">Apply All Suggestions</button>
          </div>

          <CampaignDashboard data={results} type="ongoing" />

          <div className="flex justify-center">
            <button 
              onClick={() => setResults(null)}
              className="px-10 py-4 bg-gray-900 text-white rounded-[1.5rem] font-black hover:bg-gray-800 transition-all shadow-xl"
            >
              Analyze New Live Data
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OngoingCampaignScreen;
