'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { FileText, Search, Plus, Filter, Download } from 'lucide-react';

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

const ReportsScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredReports = MOCK_REPORTS.filter((report) => {
    const matchesSearch = report.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || report.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 font-heading">Intelligence Reports</h1>
          <p className="text-gray-500 font-medium">Exportable summaries of campaign results and AI optimizations.</p>
        </div>
        
        <div className="flex gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                    type="text"
                    placeholder="Search reports..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-indigo-600/10 transition-all outline-none"
                />
            </div>
            <button className="px-6 py-3 bg-gray-900 text-white rounded-2xl text-sm font-bold shadow-xl shadow-gray-200 hover:bg-indigo-600 transition-all flex items-center gap-2">
                <Plus size={18} />
                Generate
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredReports.map((report) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center text-2xl",
                report.type === 'analytics' ? "bg-blue-50 text-blue-600" :
                  report.type === 'recommendations' ? "bg-purple-50 text-purple-600" :
                    "bg-indigo-50 text-indigo-600"
              )}>
                {report.type === 'analytics' ? '📊' : report.type === 'recommendations' ? '🤖' : '📈'}
              </div>
              <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{report.format}</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{report.size}</span>
              </div>
            </div>
            
            <h3 className="text-xl font-black text-gray-900 mb-3 leading-snug group-hover:text-indigo-600 transition-colors">
                {report.name}
            </h3>
            
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <FileText size={14} className="text-gray-400" />
                <span>Campaigns Included: <span className="text-gray-900 font-bold">{report.campaignsIncluded}</span></span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <span className="text-gray-400">📅</span>
                <span>Range: <span className="text-gray-900 font-bold">{report.dateRange.start} — {report.dateRange.end}</span></span>
              </div>
            </div>
            
            <button className="w-full py-4 bg-gray-50 text-indigo-600 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all shadow-sm flex items-center justify-center gap-2 group-hover:shadow-indigo-100">
              <Download size={16} />
              Download Report
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ReportsScreen;
