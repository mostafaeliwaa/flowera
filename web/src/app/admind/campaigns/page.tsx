'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useLocale } from '@/contexts/LocaleContext';
import { AdMindSidebar } from '@/components/dashboard/AdMindSidebar';
import { cn } from '@/lib/utils';

interface Campaign {
  id: string;
  name: string;
  platform: 'Meta Ads' | 'LinkedIn' | 'Google Ads' | 'Twitter Ads';
  status: 'active' | 'paused' | 'completed';
  budget: number;
  spend: number;
  impressions: number;
  clicks: number;
  ctr: number;
  cpc: number;
  conversions: number;
  revenue: number;
  roi: number;
  startDate: string;
  endDate: string;
}

const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: '1',
    name: 'Summer Sale Campaign',
    platform: 'Meta Ads',
    status: 'active',
    budget: 15000,
    spend: 12450,
    impressions: 482000,
    clicks: 12100,
    ctr: 2.51,
    cpc: 1.03,
    conversions: 420,
    revenue: 125800,
    roi: 411.2,
    startDate: '2025-01-01',
    endDate: '2025-02-01',
  },
  {
    id: '2',
    name: 'B2B Lead Generation',
    platform: 'LinkedIn',
    status: 'active',
    budget: 8000,
    spend: 5250,
    impressions: 89000,
    clicks: 890,
    ctr: 1.0,
    cpc: 5.90,
    conversions: 58,
    revenue: 29000,
    roi: 192.4,
    startDate: '2025-01-10',
    endDate: '2025-02-10',
  },
  {
    id: '3',
    name: 'Brand Awareness Q1',
    platform: 'Google Ads',
    status: 'active',
    budget: 5000,
    spend: 3420,
    impressions: 125000,
    clicks: 2500,
    ctr: 2.0,
    cpc: 1.37,
    conversions: 125,
    revenue: 18750,
    roi: 248.8,
    startDate: '2025-01-05',
    endDate: '2025-03-05',
  },
];

const PLATFORM_COLORS = {
  'Meta Ads': 'text-blue-600 bg-blue-50',
  'LinkedIn': 'text-blue-800 bg-blue-100',
  'Google Ads': 'text-green-600 bg-green-50',
  'Twitter Ads': 'text-sky-600 bg-sky-50',
};

const STATUS_COLORS = {
  active: 'bg-green-100 text-green-800',
  paused: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-gray-100 text-gray-800',
};

export default function CampaignsPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { direction } = useLocale();
  const [showSidebar, setShowSidebar] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlatform, setFilterPlatform] = useState<string>('all');
  const [showUploadDialog, setShowUploadDialog] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (!mobile) setShowSidebar(true);
      else setShowSidebar(false);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const addParam = urlParams.get('add');
      if (addParam === 'true') {
        setShowUploadDialog(true);
        router.replace('/admind/campaigns', { scroll: false });
      }
    }
  }, [router]);

  const handleLogout = () => router.push('/admind/login');

  const handleViewCampaign = (campaign: Campaign) => {
    router.push(`/admind/campaigns/view?id=${campaign.id}`);
  };

  const filteredCampaigns = MOCK_CAMPAIGNS.filter((campaign) => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = filterPlatform === 'all' || campaign.platform === filterPlatform;
    return matchesSearch && matchesPlatform;
  });

  const totalStats = MOCK_CAMPAIGNS.reduce(
    (acc, campaign) => ({
      spend: acc.spend + campaign.spend,
      impressions: acc.impressions + campaign.impressions,
      clicks: acc.clicks + campaign.clicks,
      conversions: acc.conversions + campaign.conversions,
      revenue: acc.revenue + campaign.revenue,
    }),
    { spend: 0, impressions: 0, clicks: 0, conversions: 0, revenue: 0 }
  );

  const avgCTR = totalStats.clicks > 0
    ? (totalStats.clicks / totalStats.impressions * 100).toFixed(2)
    : '0.00';
  const avgCPC = totalStats.clicks > 0
    ? (totalStats.spend / totalStats.clicks).toFixed(2)
    : '0.00';
  const totalROI = totalStats.spend > 0
    ? ((totalStats.revenue - totalStats.spend) / totalStats.spend * 100).toFixed(1)
    : '0.0';

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 overflow-hidden" dir={direction}>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4 min-w-0">
            <button
              onClick={() => setShowSidebar(!showSidebar)}
              className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              <span className="text-xl">📈</span>
              <h1 className="font-heading font-bold text-gray-900 truncate">Campaigns</h1>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <LanguageSwitcher />
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area with Sidebar */}
      <div className="flex-1 flex overflow-hidden relative">
        <AdMindSidebar
          isOpen={showSidebar}
          onClose={() => setShowSidebar(false)}
          isMobile={isMobile}
        >
          {/* Campaigns Specific Filters */}
          <div className="px-3 space-y-4">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
              Campaign Filters
            </h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Search</label>
                <input
                  type="text"
                  placeholder="Filter by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-gray-500 uppercase">Platform</label>
                <select
                  value={filterPlatform}
                  onChange={(e) => setFilterPlatform(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="all">All Platforms</option>
                  <option value="Meta Ads">Meta Ads</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="Google Ads">Google Ads</option>
                  <option value="Twitter Ads">Twitter Ads</option>
                </select>
              </div>
            </div>
          </div>
        </AdMindSidebar>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto min-w-0 custom-scrollbar p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8 pb-10">
            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Spend', value: `$${totalStats.spend.toLocaleString()}`, color: 'indigo' },
                { label: 'Avg CTR', value: `${avgCTR}%`, color: 'purple' },
                { label: 'Conversions', value: totalStats.conversions.toString(), color: 'blue' },
                { label: 'ROI', value: `${totalROI}%`, color: 'emerald' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
                >
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{stat.label}</p>
                  <p className={cn("text-2xl font-bold font-heading", `text-${stat.color}-600`)}>{stat.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Campaigns Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
              <div className="p-8 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 font-heading tracking-tight">Active Campaigns</h2>
                  <p className="text-gray-500 text-sm font-medium mt-1">Managing {filteredCampaigns.length} campaigns across 4 platforms</p>
                </div>
                <button
                  onClick={() => setShowUploadDialog(true)}
                  className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-indigo-300 transition-all active:scale-95"
                >
                  + New Campaign
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-start">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Campaign Name</th>
                      <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Platform</th>
                      <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Status</th>
                      <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-end">Spend</th>
                      <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-end">ROI</th>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredCampaigns.map((campaign) => (
                      <tr key={campaign.id} className="group hover:bg-indigo-50/30 transition-colors">
                        <td className="px-8 py-6">
                          <p className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{campaign.name}</p>
                          <p className="text-[10px] text-gray-400 mt-1 font-medium">{campaign.startDate} — {campaign.endDate}</p>
                        </td>
                        <td className="px-6 py-6 text-center">
                          <span className={cn("inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider", PLATFORM_COLORS[campaign.platform])}>
                            {campaign.platform}
                          </span>
                        </td>
                        <td className="px-6 py-6 text-center">
                          <span className={cn("inline-flex px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider", STATUS_COLORS[campaign.status])}>
                            {campaign.status}
                          </span>
                        </td>
                        <td className="px-6 py-6 text-end">
                          <p className="text-sm font-bold text-gray-900">${campaign.spend.toLocaleString()}</p>
                          <p className="text-[10px] text-gray-400 mt-1 font-medium">of ${campaign.budget.toLocaleString()}</p>
                        </td>
                        <td className="px-6 py-6 text-end">
                          <span className="text-sm font-bold text-emerald-600">+{campaign.roi.toFixed(1)}%</span>
                        </td>
                        <td className="px-8 py-6 text-end">
                          <button
                            onClick={() => handleViewCampaign(campaign)}
                            className="text-xs font-black text-indigo-600 hover:text-indigo-800 uppercase tracking-widest"
                          >
                            Analyze
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Upload Dialog */}
      <AnimatePresence>
        {showUploadDialog && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowUploadDialog(false)}
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold font-heading text-gray-900">Upload Data</h3>
                  <button onClick={() => setShowUploadDialog(false)} className="text-gray-400 hover:text-gray-600 transition-colors text-2xl">×</button>
                </div>

                <div className="border-4 border-dashed border-gray-100 rounded-3xl p-10 text-center hover:border-indigo-100 hover:bg-indigo-50/30 transition-all cursor-pointer group">
                  <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <p className="text-lg font-bold text-gray-900 mb-1">Drop CSV here</p>
                  <p className="text-sm text-gray-500 font-medium tracking-tight">or click to browse from your device</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <button onClick={() => setShowUploadDialog(false)} className="py-4 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-50 transition-colors">Cancel</button>
                  <button onClick={() => setShowUploadDialog(false)} className="py-4 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-indigo-600 transition-all shadow-lg active:scale-95">Complete Upload</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
