'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useLocale } from '@/contexts/LocaleContext';
import { AdMindSidebar } from '@/components/dashboard/AdMindSidebar';
import { cn } from '@/lib/utils';
import { AdMindAPI } from '@/lib/api';

interface DailyMetric {
  date: string;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  revenue: number;
}

interface PlatformData {
  platform: string;
  spend: number;
  revenue: number;
  clicks: number;
  conversions: number;
  ctr: number;
  cpc: number;
  roi: number;
}

interface CampaignPerformance {
  name: string;
  platform: string;
  spend: number;
  revenue: number;
  roi: number;
  conversions: number;
}

const generateDailyData = (): DailyMetric[] => {
  const days = 30;
  const data: DailyMetric[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      impressions: Math.floor(Math.random() * 50000 + 20000),
      clicks: Math.floor(Math.random() * 5000 + 1000),
      conversions: Math.floor(Math.random() * 200 + 50),
      spend: Math.floor(Math.random() * 2000 + 500),
      revenue: Math.floor(Math.random() * 10000 + 3000),
    });
  }
  return data;
};

const MOCK_PLATFORM_DATA: PlatformData[] = [
  { platform: 'Meta Ads', spend: 12450, revenue: 125800, clicks: 12100, conversions: 420, ctr: 2.51, cpc: 1.03, roi: 411.2 },
  { platform: 'LinkedIn', spend: 5250, revenue: 29000, clicks: 890, conversions: 58, ctr: 1.0, cpc: 5.90, roi: 192.4 },
  { platform: 'Google Ads', spend: 3420, revenue: 18750, clicks: 2500, conversions: 125, ctr: 2.0, cpc: 1.37, roi: 248.8 },
  { platform: 'Twitter Ads', spend: 1800, revenue: 8500, clicks: 1200, conversions: 45, ctr: 1.5, cpc: 1.50, roi: 172.2 },
];

const MOCK_CAMPAIGN_PERFORMANCE: CampaignPerformance[] = [
  { name: 'Summer Sale Campaign', platform: 'Meta Ads', spend: 12450, revenue: 125800, roi: 411.2, conversions: 420 },
  { name: 'B2B Lead Generation', platform: 'LinkedIn', spend: 5250, revenue: 29000, roi: 192.4, conversions: 58 },
  { name: 'Brand Awareness Q1', platform: 'Google Ads', spend: 3420, revenue: 18750, roi: 248.8, conversions: 125 },
  { name: 'Product Launch', platform: 'Meta Ads', spend: 8900, revenue: 45200, roi: 308.0, conversions: 180 },
  { name: 'Holiday Campaign', platform: 'Google Ads', spend: 2100, revenue: 11200, roi: 233.3, conversions: 95 },
];

export default function AnalyticsPage() {
  const router = useRouter();
  const { direction } = useLocale();
  const [showSidebar, setShowSidebar] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedMetric, setSelectedMetric] = useState<'spend' | 'revenue' | 'clicks' | 'conversions'>('revenue');
  const [stats, setStats] = useState<any>(null);
  const [platforms, setPlatforms] = useState<PlatformData[]>([]);
  const [trends, setTrends] = useState<DailyMetric[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const handleLogout = async () => {
    localStorage.removeItem('admind_token');
    router.push('/admind/login');
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await AdMindAPI.getDashboardData();
        if (result.status === 'success') {
          setStats(result.data.stats);
          setPlatforms(result.data.platforms.map((p: any) => ({
            platform: p.platform_name,
            spend: parseFloat(p.spend),
            revenue: parseFloat(p.revenue),
            clicks: parseInt(p.clicks || 0),
            conversions: parseInt(p.conversions),
            roi: p.spend > 0 ? ((p.revenue - p.spend) / p.spend * 100) : 0,
            ctr: p.clicks > 0 ? (p.clicks / 1000) : 0, // Mocked CTR if clicks present
            cpc: p.clicks > 0 ? (p.spend / p.clicks) : 0
          })));
          setTrends(result.data.trends.map((t: any) => ({
            date: t.date,
            spend: parseFloat(t.spend),
            revenue: parseFloat(t.revenue),
            clicks: parseInt(t.clicks),
            conversions: parseInt(t.conversions),
            impressions: parseInt(t.clicks) * 10 // Mocked impressions
          })));
        }
      } catch (err) {
        console.error("Analytics fetch failed:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalSpend = stats?.total_spend || 0;
  const totalRevenue = stats?.total_revenue || 0;
  const overallROI = stats?.roi?.toFixed(1) || '0.0';
  const avgCTR = (platforms.reduce((sum, p) => sum + p.ctr, 0) / (platforms.length || 1)).toFixed(2);

  const maxValue = Math.max(...trends.map(d => parseFloat(d[selectedMetric] as any) || 0), 1);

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
              <span className="text-xl">📊</span>
              <h1 className="font-heading font-bold text-gray-900 truncate">Analytics</h1>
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
              Time Range
            </h3>
            <div className="space-y-1">
              {(['7d', '30d', '90d'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={cn(
                    "w-full px-4 py-2.5 rounded-xl text-start text-xs font-bold transition-all",
                    timeRange === range
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-100"
                      : "text-gray-500 hover:bg-indigo-50 hover:text-indigo-600"
                  )}
                >
                  {range === '7d' ? 'Last 7 Days' : range === '30d' ? 'Last 30 Days' : 'Last 90 Days'}
                </button>
              ))}
            </div>
          </div>
        </AdMindSidebar>

        <main className="flex-1 overflow-y-auto custom-scrollbar p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8 pb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Spend', value: `$${totalSpend.toLocaleString()}`, color: 'indigo' },
                { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, color: 'emerald' },
                { label: 'Overall ROI', value: `${overallROI}%`, color: 'purple' },
                { label: 'Avg CTR', value: `${avgCTR}%`, color: 'blue' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
                >
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">{stat.label}</p>
                  <p className={cn("text-2xl font-bold font-heading", `text-${stat.color}-600`)}>{stat.value}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-xl font-bold text-gray-900 font-heading">Performance Trends</h2>
                <div className="flex gap-2 bg-gray-50 p-1 rounded-xl">
                  {(['spend', 'revenue', 'clicks', 'conversions'] as const).map((metric) => (
                    <button
                      key={metric}
                      onClick={() => setSelectedMetric(metric)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                        selectedMetric === metric
                          ? "bg-white text-indigo-600 shadow-sm"
                          : "text-gray-400 hover:text-gray-600"
                      )}
                    >
                      {metric}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-8 h-80 flex items-end justify-between gap-1">
                {trends.map((day, idx) => (
                  <div
                    key={idx}
                    className="flex-1 bg-gradient-to-t from-indigo-600 to-purple-400 rounded-lg hover:brightness-110 transition-all group relative"
                    style={{ height: `${maxValue > 0 ? (parseFloat(day[selectedMetric] as any) / maxValue) * 100 : 0}%` }}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
