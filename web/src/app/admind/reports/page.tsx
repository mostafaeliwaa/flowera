'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useLocale } from '@/contexts/LocaleContext';
import { AdMindSidebar } from '@/components/dashboard/AdMindSidebar';
import { cn } from '@/lib/utils';

interface Report {
  id: string;
  name: string;
  type: 'analytics' | 'recommendations' | 'combined';
  format: 'pdf' | 'excel';
  status: 'completed' | 'generating' | 'failed';
  createdAt: string;
  dateRange: { start: string; end: string; };
  size: string;
  downloadUrl?: string;
  campaignsIncluded: number;
}

const MOCK_REPORTS: Report[] = [
  { id: '1', name: 'Q1 2025 Marketing Analytics Report', type: 'analytics', format: 'pdf', status: 'completed', createdAt: '2025-01-27T10:30:00.000Z', dateRange: { start: '2025-01-01', end: '2025-01-27' }, size: '2.4 MB', downloadUrl: '/reports/report-1.pdf', campaignsIncluded: 12 },
  { id: '2', name: 'AI Recommendations - January 2025', type: 'recommendations', format: 'excel', status: 'completed', createdAt: '2025-01-26T14:15:00.000Z', dateRange: { start: '2025-01-01', end: '2025-01-26' }, size: '856 KB', downloadUrl: '/reports/recommendations-1.xlsx', campaignsIncluded: 8 },
  { id: '3', name: 'Comprehensive Campaign Analysis', type: 'combined', format: 'pdf', status: 'completed', createdAt: '2025-01-25T09:00:00.000Z', dateRange: { start: '2024-12-01', end: '2025-01-25' }, size: '5.8 MB', downloadUrl: '/reports/combined-1.pdf', campaignsIncluded: 25 },
];

export default function ReportsPage() {
  const router = useRouter();
  const { direction } = useLocale();
  const [showSidebar, setShowSidebar] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);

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

  const handleLogout = () => router.push('/admind/login');

  const filteredReports = MOCK_REPORTS.filter((report) => {
    const matchesSearch = report.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || report.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 overflow-hidden" dir={direction}>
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
              <span className="text-xl">📄</span>
              <h1 className="font-heading font-bold text-gray-900 truncate">Reports</h1>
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

      <div className="flex-1 flex overflow-hidden relative">
        <AdMindSidebar
          isOpen={showSidebar}
          onClose={() => setShowSidebar(false)}
          isMobile={isMobile}
        >
          <div className="px-3 space-y-4">
            <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">
              Report Filters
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
                <label className="text-[10px] font-bold text-gray-500 uppercase">Type</label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full h-10 px-3 bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="all">All Types</option>
                  <option value="analytics">Analytics</option>
                  <option value="recommendations">Recommendations</option>
                  <option value="combined">Combined</option>
                </select>
              </div>
            </div>
          </div>
        </AdMindSidebar>

        <main className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8 pb-10">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 font-heading tracking-tight">Recent Reports</h2>
                <p className="text-gray-500 text-sm font-medium mt-1">Generated {filteredReports.length} reports this month</p>
              </div>
              <button
                onClick={() => setShowGenerateDialog(true)}
                className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
              >
                + Generate New
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReports.map((report) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl hover:translate-y-[-4px] transition-all group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center text-xl",
                      report.type === 'analytics' ? "bg-blue-50 text-blue-600" :
                        report.type === 'recommendations' ? "bg-purple-50 text-purple-600" :
                          "bg-indigo-50 text-indigo-600"
                    )}>
                      {report.type === 'analytics' ? '📊' : report.type === 'recommendations' ? '🤖' : '📈'}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{report.format} • {report.size}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug group-hover:text-indigo-600 transition-colors">{report.name}</h3>
                  <div className="space-y-2 mb-6">
                    <p className="text-xs text-gray-500 font-medium">Campaigns: <span className="text-gray-900">{report.campaignsIncluded}</span></p>
                    <p className="text-xs text-gray-500 font-medium">Range: <span className="text-gray-900">{report.dateRange.start} — {report.dateRange.end}</span></p>
                  </div>
                  <button className="w-full py-3 bg-gray-50 text-indigo-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                    Download Report
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
