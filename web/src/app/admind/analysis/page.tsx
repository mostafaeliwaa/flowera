'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
    MessageSquare,
    FileText,
    LogOut,
    Menu,
    DollarSign,
    TrendingUp,
    Zap,
    Target,
    Activity,
    ShieldCheck,
    RefreshCw,
    Upload,
    Trash2,
    Edit2,
    Check,
    X,
    History,
    ArrowRight
} from 'lucide-react';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useLocale } from '@/contexts/LocaleContext';
import { AdMindSidebar } from '@/components/dashboard/AdMindSidebar';
import { MetricCard } from '@/components/dashboard/MetricCard';
import {
    PlatformComparisonChart,
    CostMetricsChart,
    LocationPerformanceChart
} from '@/components/dashboard/DashboardCharts';
import { InsightCard } from '@/components/dashboard/DashboardInsights';
import { DataListing } from '@/components/dashboard/DataListing';
import { AdMindAPI } from '@/lib/api';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdMindAnalysisPage() {
    const router = useRouter();
    const { direction } = useLocale();
    const [showSidebar, setShowSidebar] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [sessionId, setSessionId] = useState<string | null>(null);
    const [dashboardData, setDashboardData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const fetchDashboardData = useCallback(async () => {
        setLoading(true);
        try {
            const result = await AdMindAPI.getDashboard();
            if (result.status === 'success') {
                setDashboardData(result);
            } else {
                console.error("Failed to fetch dashboard data");
                localStorage.removeItem('admind_session_id');
                router.push('/admind/dashboard');
            }
        } catch (error) {
            console.error("API Error:", error);
        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => {
        // Mobile detection
        const checkMobile = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);
            if (!mobile) setShowSidebar(true);
            else setShowSidebar(false);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);

        // Initial session check
        const savedSession = localStorage.getItem('admind_session_id');
        if (savedSession) {
            setSessionId(savedSession);
        }
        fetchDashboardData();

        return () => window.removeEventListener('resize', checkMobile);
    }, [router, fetchDashboardData]);

    const handleSessionSelect = (sid: string) => {
        setSessionId(sid);
        localStorage.setItem('admind_session_id', sid);
        fetchDashboardData();
    };

    const handleLogout = () => router.push('/admind/login');

    const data = dashboardData;

    return (
        <div className="flex h-screen bg-transparent overflow-hidden relative" dir={direction}>
            <AdMindSidebar
                isOpen={showSidebar}
                onClose={() => setShowSidebar(false)}
                isMobile={isMobile}
                filterOptions={data?.filter_options}
                onSessionSelect={handleSessionSelect}
            />

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-8 flex-shrink-0 z-10 shadow-sm">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setShowSidebar(!showSidebar)}
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <Menu className="w-6 h-6 text-gray-600" />
                        </button>
                        <div className="flex items-center gap-2">
                            <span className="text-2xl">🧠</span>
                            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 font-heading">
                                AD Mind - Analysis View
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => router.push('/admind/dashboard')}
                            className="text-xs font-bold text-gray-500 hover:text-indigo-600 flex items-center gap-1 transition-colors"
                        >
                            Back to Dashboard
                        </button>
                        <LanguageSwitcher />
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-rose-600 transition-colors"
                        >
                            <LogOut className="w-4 h-4" />
                            <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#f8fafc]">
                    {loading ? (
                        <div className="h-full flex flex-col items-center justify-center space-y-4">
                            <RefreshCw className="w-12 h-12 text-indigo-600 animate-spin" />
                            <p className="text-gray-500 font-bold font-heading">Processing Data...</p>
                        </div>
                    ) : data ? (
                        <div className="max-w-7xl mx-auto space-y-8 pb-12">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                                <div>
                                    <p className="text-indigo-600 font-bold text-xs uppercase tracking-widest mb-2">Campaign Intelligence</p>
                                    <h2 className="text-4xl font-black text-gray-900 tracking-tight">Executive Dashboard</h2>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => router.push('/admind/chatbot')}
                                        className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                                    >
                                        <MessageSquare className="w-5 h-5" />
                                        Chat with Dr. Mind
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                <MetricCard label="Total Revenue" value={data.metrics.total_revenue.formatted} icon={DollarSign} color="bg-indigo-100 text-indigo-600" />
                                <MetricCard label="Total Ad Spend" value={data.metrics.total_spent.formatted} icon={Zap} color="bg-rose-100 text-rose-600" />
                                <MetricCard label="Average ROI" value={data.metrics.avg_roi.formatted} icon={TrendingUp} color="bg-emerald-100 text-emerald-600" />
                                <MetricCard label="Total Profit" value={data.metrics.total_profit.formatted} icon={ShieldCheck} color="bg-blue-100 text-blue-600" />
                                <MetricCard label="Total Conversions" value={data.metrics.total_conversions.formatted} icon={Target} color="bg-purple-100 text-purple-600" />
                                <MetricCard label="Average CPA" value={data.metrics.avg_cpa.formatted} icon={Activity} color="bg-amber-100 text-amber-600" />
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                <div className="lg:col-span-2">
                                    <PlatformComparisonChart data={data.charts.platform_comparison} />
                                </div>
                                <div className="lg:col-span-1">
                                    <LocationPerformanceChart data={data.charts.location_performance} />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-8">
                                <DataListing data={data.table_data} />
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex items-center justify-center">
                            <p className="text-gray-400 font-medium">No session data found. Return to dashboard to select an analysis.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
