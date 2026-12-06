'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    History, 
    Search, 
    Filter, 
    ArrowLeft,
    Calendar, 
    Activity, 
    CheckCircle, 
    Loader2, 
    AlertCircle,
    ChevronRight,
    TrendingUp,
    DollarSign,
    Target,
    BarChart3,
    PieChart,
    MapPin,
    Users,
    Lightbulb,
    FileText,
    ArrowDownRight,
    Download,
    Sparkles
} from 'lucide-react';
import { AdMindAPI } from '@/lib/api';
import { cn } from '@/lib/utils';
import { CampaignAnalytics, CampaignData } from '@/lib/campaign-analytics';
import CampaignDashboard from './CampaignDashboard';

interface AnalysisHistoryItem {
    id: string;
    name: string;
    type: 'ongoing' | 'post';
    status: string;
    date: string;
    summary: string;
    full_insights: string;
    metrics: {
        spend: number;
        revenue: number;
        roi: string;
    }
}

const AnalyticsScreen: React.FC = () => {
    const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);
    const [view, setView] = useState<'list' | 'dashboard'>('list');
    const [isLoading, setIsLoading] = useState(true);
    const [isDetailLoading, setIsDetailLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState<'all' | 'ongoing' | 'post'>('all');
    
    const [selectedItem, setSelectedItem] = useState<AnalysisHistoryItem | null>(null);
    const [detailData, setDetailData] = useState<any>(null);
    const [kpis, setKpis] = useState<any>(null);
    const [insights, setInsights] = useState<any>(null);

    // Initial Fetch
    useEffect(() => {
        const fetchHistory = async () => {
            setIsLoading(true);
            try {
                const result = await AdMindAPI.getAnalysisHistory();
                if (result.status === 'success') {
                    setHistory(result.history);
                }
            } catch (err) {
                console.error("Failed to fetch analysis history:", err);
                setError("I couldn't retrieve your analysis history right now.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const handleItemClick = async (item: AnalysisHistoryItem) => {
        setSelectedItem(item);
        setIsDetailLoading(true);
        try {
            const result = await AdMindAPI.getAnalysisDetail(item.id);
            if (result.status === 'success') {
                const rawData = result.data.raw_data || result.data.platforms;
                setDetailData(rawData);
                
                // Process KPIs and Insights if we have raw data
                if (Array.isArray(rawData) && rawData.length > 0) {
                    const computedKpis = CampaignAnalytics.computeKPIs(rawData);
                    const computedInsights = CampaignAnalytics.computeInsights(rawData);
                    setKpis(computedKpis);
                    setInsights(computedInsights);
                }
                
                setView('dashboard');
            } else {
                setError("Failed to load details for this campaign.");
            }
        } catch (err) {
            console.error("Detail fetch failed:", err);
            setError("Connection to intelligence archive failed.");
        } finally {
            setIsDetailLoading(false);
        }
    };

    const filteredHistory = history.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.summary.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'all' || item.type === filterType;
        return matchesSearch && matchesType;
    });

    // Loading State
    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[500px] gap-4">
                <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-500 font-bold animate-pulse">Reading the intelligence archives...</p>
            </div>
        );
    }

    // Dashboard View
    if (view === 'dashboard' && selectedItem) {
        return (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-700 pb-20">
                {/* Dashboard Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <button 
                            onClick={() => setView('list')}
                            className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-500 hover:text-indigo-600 hover:border-indigo-100 transition-all shadow-sm"
                        >
                            <ArrowLeft size={24} />
                        </button>
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <span className={cn(
                                    "text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full",
                                    selectedItem.type === 'post' ? "bg-purple-100 text-purple-600" : "bg-indigo-100 text-indigo-600"
                                )}>
                                    {selectedItem.type === 'post' ? 'Full Strategic Audit' : 'Ongoing Performance'}
                                </span>
                                <span className="text-gray-400 text-xs font-bold flex items-center gap-1">
                                    <Calendar size={12} />
                                    {new Date(selectedItem.date).toLocaleDateString()}
                                </span>
                            </div>
                            <h1 className="text-4xl font-black text-gray-900 font-heading tracking-tight">
                                {selectedItem.name}
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Buttons removed as requested */}
                    </div>
                </div>

                {/* Executive KPIs */}
                {kpis ? (
                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Revenue</p>
                            <p className="text-2xl font-black text-gray-900">${kpis.totalRevenue.toLocaleString()}</p>
                            <div className="mt-2 text-emerald-500 text-xs font-bold flex items-center gap-1">
                                <TrendingUp size={12} /> Positive
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Budget Spent</p>
                            <p className="text-2xl font-black text-gray-900">${kpis.totalBudget.toLocaleString()}</p>
                            <div className="mt-2 text-gray-400 text-xs font-bold">
                                {((kpis.totalBudget / (kpis.totalRevenue || 1)) * 100).toFixed(1)}% Ratio
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Profit</p>
                            <p className={cn("text-2xl font-black", kpis.totalProfit >= 0 ? "text-emerald-600" : "text-rose-600")}>
                                ${kpis.totalProfit.toLocaleString()}
                            </p>
                        </div>
                        <div className="bg-indigo-50 p-6 rounded-[2rem] border border-indigo-100 shadow-sm">
                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">ROI Efficiency</p>
                            <p className="text-2xl font-black text-indigo-600">{kpis.avgROI.toFixed(2)}x</p>
                        </div>
                        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Avg CPA</p>
                            <p className="text-2xl font-black text-gray-900">${kpis.avgCPA.toFixed(2)}</p>
                        </div>
                    </div>
                ) : (
                    <div className="bg-indigo-50/50 p-8 rounded-[2rem] border border-dashed border-indigo-200 text-center">
                        <Loader2 className="mx-auto text-indigo-400 animate-spin mb-2" />
                        <p className="text-indigo-600 font-bold">Reconstructing performance matrix...</p>
                    </div>
                )}

                {/* Dashboard Charts Section */}
                <CampaignDashboard data={{ Cleaned_data: detailData }} type={selectedItem.type} />

                {/* Insights Section */}
                {insights && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="bg-emerald-50/50 p-8 rounded-[2.5rem] border border-emerald-100">
                            <div className="flex items-center gap-3 text-emerald-600 font-black uppercase tracking-widest text-xs mb-4">
                                <DollarSign size={18} /> Financial Summary
                            </div>
                            <p className="text-gray-700 font-medium leading-relaxed">{insights.financial}</p>
                        </div>
                        <div className="bg-indigo-50/50 p-8 rounded-[2.5rem] border border-indigo-100">
                            <div className="flex items-center gap-3 text-indigo-600 font-black uppercase tracking-widest text-xs mb-4">
                                <Users size={18} /> Top Segments
                            </div>
                            <p className="text-gray-700 font-medium leading-relaxed">{insights.topSegments}</p>
                        </div>
                        <div className="bg-amber-50/50 p-8 rounded-[2.5rem] border border-amber-100">
                            <div className="flex items-center gap-3 text-amber-600 font-black uppercase tracking-widest text-xs mb-4">
                                <AlertCircle size={18} /> Areas for Attention
                            </div>
                            <p className="text-gray-700 font-medium leading-relaxed">{insights.warnings}</p>
                        </div>
                    </div>
                )}

                {/* Detailed AI Report */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-black text-gray-900 font-heading flex items-center gap-3">
                        <div className="w-1.5 h-8 bg-indigo-600 rounded-full" />
                        Dr. Mind&apos;s Full Retrospective
                    </h3>
                    <div className="bg-white border border-gray-100 p-10 rounded-[3rem] shadow-sm prose prose-indigo max-w-none">
                        <p className="text-gray-600 leading-relaxed text-lg whitespace-pre-wrap">
                            {selectedItem.full_insights}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // List View (Default)
    return (
        <div className="space-y-8 animate-in fade-in duration-700 pb-20">
            {/* Header Area */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 font-heading tracking-tight flex items-center gap-3">
                        <History className="text-indigo-600" size={36} />
                        Analysis History
                    </h1>
                    <p className="text-gray-500 font-medium mt-1 text-lg">Your global vault of marketing intelligence and ROI audits.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-600 transition-colors" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search campaigns..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-12 pr-6 py-3 bg-white border border-gray-100 rounded-2xl shadow-sm focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none w-full lg:w-64 font-medium transition-all"
                        />
                    </div>
                    <div className="flex bg-gray-50 p-1 rounded-2xl border border-gray-100">
                        {(['all', 'ongoing', 'post'] as const).map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilterType(type)}
                                className={cn(
                                    "px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                                    filterType === type 
                                        ? "bg-white text-indigo-600 shadow-sm" 
                                        : "text-gray-400 hover:text-gray-600"
                                )}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* History Feed */}
            <div className="grid grid-cols-1 gap-6">
                {isDetailLoading && (
                    <div className="fixed inset-0 z-[110] bg-white/60 backdrop-blur-sm flex items-center justify-center">
                        <div className="flex flex-col items-center gap-4">
                            <Loader2 className="w-12 h-12 text-indigo-600 animate-spin" />
                            <p className="font-black text-gray-900">Entering Intelligence Dashboard...</p>
                        </div>
                    </div>
                )}
                
                {filteredHistory.length > 0 ? (
                    filteredHistory.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            onClick={() => handleItemClick(item)}
                            className="group relative bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all cursor-pointer overflow-hidden"
                        >
                            {/* ROI Badge */}
                            <div className={cn(
                                "absolute top-0 right-0 px-8 py-3 rounded-bl-[2rem] font-black flex items-center gap-2",
                                parseFloat(item.metrics.roi) >= 1.0 ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                            )}>
                                {parseFloat(item.metrics.roi) >= 1.0 ? <TrendingUp size={18} /> : <ArrowDownRight size={18} />}
                                {item.metrics.roi}x ROI
                            </div>

                            <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                                {/* Left Side: Meta */}
                                <div className="flex-shrink-0 flex items-center gap-6">
                                    <div className={cn(
                                        "w-16 h-16 rounded-3xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 duration-500",
                                        item.type === 'post' ? "bg-purple-600 text-white shadow-purple-100" : "bg-indigo-600 text-white shadow-indigo-100"
                                    )}>
                                        {item.type === 'post' ? <CheckCircle size={28} /> : <Activity size={28} />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className={cn(
                                                "text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full",
                                                item.type === 'post' ? "bg-purple-50 text-purple-600" : "bg-indigo-50 text-indigo-600"
                                            )}>
                                                {item.type === 'post' ? 'Strategic Review' : 'Active Guard'}
                                            </span>
                                            <span className="text-gray-400 text-xs flex items-center gap-1 font-bold">
                                                <Calendar size={12} />
                                                {new Date(item.date).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-black text-gray-900 font-heading">{item.name}</h3>
                                    </div>
                                </div>

                                {/* Middle Side: Summary */}
                                <div className="flex-1">
                                    <p className="text-gray-500 font-medium line-clamp-2 pr-12">
                                        {item.summary}
                                    </p>
                                </div>

                                {/* Right Side: Mini Stats */}
                                <div className="flex items-center gap-8 pr-12 border-l border-gray-50 pl-8">
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Spend</p>
                                        <p className="text-lg font-black text-gray-900">${item.metrics.spend.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Revenue</p>
                                        <p className="text-lg font-black text-gray-900">${item.metrics.revenue.toLocaleString()}</p>
                                    </div>
                                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                        <ChevronRight size={20} />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
                        <History size={64} className="mx-auto text-gray-300 mb-6" />
                        <h3 className="text-2xl font-black text-gray-900 font-heading">No history found</h3>
                        <p className="text-gray-500 font-medium max-w-md mx-auto mt-2">Run your first campaign analysis or active optimization to start building your intelligence vault.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AnalyticsScreen;
