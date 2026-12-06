'use client';

import React, { useState } from 'react';
import { Upload, Loader2, AlertCircle, TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import { AdMindAPI } from '@/lib/api';
import CampaignDashboard from './CampaignDashboard';

const PostCampaignScreen: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);
    
    try {
      localStorage.setItem('admind_upload_mode', 'post_campaign');
      const response = await AdMindAPI.uploadFile(file);
      
      if (response.status === 'success') {
        const resultText = JSON.stringify(response.LLM_Summary || response.recommendation_resulets || "");
        if (resultText.includes('429') || resultText.includes('Quota exceeded')) {
          setError("I've been thinking very hard today and I need just a moment to catch my breath! My intelligence quota has been reached for the hour. Please wait a moment and try again.");
        } else {
          setResults(response.recommendation_resulets || response);
        }
      } else {
        setError(response.message || 'Analysis failed');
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
          <h1 className="text-3xl font-black text-gray-900 font-heading">Post-Campaign Analysis</h1>
          <p className="text-gray-500 font-medium">Deep-dive into completed campaign performance and ROI.</p>
        </div>
      </div>

      {!results ? (
        <div className="max-w-4xl mx-auto">
          <label className="relative flex flex-col items-center justify-center w-full h-[400px] border-2 border-dashed border-gray-200 rounded-[3rem] bg-white hover:bg-indigo-50/30 hover:border-indigo-200 transition-all cursor-pointer group overflow-hidden">
            <input 
              type="file" 
              className="hidden" 
              accept=".csv" 
              onChange={handleFileChange}
              disabled={isUploading}
            />
            
            <div className="flex flex-col items-center justify-center pb-6">
              <div className="w-24 h-24 bg-indigo-50 rounded-[2rem] flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-xl shadow-indigo-100/50">
                {isUploading ? <Loader2 size={40} className="animate-spin" /> : <Upload size={40} />}
              </div>
              <p className="mb-2 text-2xl font-black text-gray-900">
                {isUploading ? 'Analyzing intelligence...' : 'Drop your campaign CSV here'}
              </p>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">
                AI will extract ROI, Costs, and Targeting Insights
              </p>
            </div>
            
            {error && (
              <div className="absolute bottom-10 left-0 right-0 flex justify-center px-4">
                <div className="bg-rose-50 text-rose-600 px-8 py-4 rounded-3xl text-sm font-bold flex items-center gap-3 border border-rose-100 shadow-2xl max-w-lg text-center animate-in slide-in-from-bottom-4 duration-500">
                  <AlertCircle size={24} className="shrink-0" />
                  <span>{error.includes('429') || error.toLowerCase().includes('quota') 
                    ? "I've been thinking very hard today and I need just a moment to catch my breath! My intelligence quota has been reached for the hour. Please wait a moment and try again." 
                    : error}</span>
                </div>
              </div>
            )}
          </label>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4"><DollarSign size={24} /></div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Total Spend</p>
                <p className="text-2xl font-black text-gray-900">$24,500</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-4"><TrendingUp size={24} /></div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Avg. ROI</p>
                <p className="text-2xl font-black text-gray-900">3.4x</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4"><Users size={24} /></div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Impressions</p>
                <p className="text-2xl font-black text-gray-900">1.2M</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-4"><Target size={24} /></div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Efficiency</p>
                <p className="text-2xl font-black text-gray-900">88%</p>
            </div>
          </div>

          <CampaignDashboard data={results} type="post" />

          <div className="flex justify-center">
            <button 
              onClick={() => setResults(null)}
              className="px-10 py-4 bg-gray-900 text-white rounded-[1.5rem] font-black hover:bg-gray-800 transition-all shadow-xl"
            >
              Start New Analysis
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCampaignScreen;
