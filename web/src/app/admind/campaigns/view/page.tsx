'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { useLocale } from '@/contexts/LocaleContext';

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

const MOCK_CAMPAIGNS: Record<string, Campaign> = {
  '1': {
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
  '2': {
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
  '3': {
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
};

// Generate mock daily data for last 30 days
const generateDailyData = (campaign: Campaign) => {
  const days = 30;
  const data: Array<{ date: string; impressions: number; clicks: number; conversions: number; spend: number; revenue: number }> = [];
  const avgDailySpend = campaign.spend / days;
  const avgDailyClicks = campaign.clicks / days;
  const avgDailyConversions = campaign.conversions / days;

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      impressions: Math.floor(Math.random() * 20000 + 10000),
      clicks: Math.floor(avgDailyClicks * (0.8 + Math.random() * 0.4)),
      conversions: Math.floor(avgDailyConversions * (0.5 + Math.random() * 1.0)),
      spend: Math.floor(avgDailySpend * (0.8 + Math.random() * 0.4)),
      revenue: Math.floor((campaign.revenue / days) * (0.5 + Math.random() * 1.0)),
    });
  }
  return data;
};

const getAIInsights = (campaign: Campaign) => {
  return [
    {
      type: campaign.ctr < 2 ? ('warning' as const) : ('success' as const),
      title: campaign.ctr < 2 ? 'CTR Below Average' : 'CTR Performing Well',
      message: `Your CTR is ${campaign.ctr}% ${campaign.ctr < 2 ? 'which is below the 2% industry average' : 'which exceeds industry benchmarks'}`,
      recommendation: campaign.ctr < 2 
        ? 'Consider refreshing ad creatives and testing new headlines to improve engagement'
        : 'Keep monitoring CTR. Consider scaling this campaign for broader reach',
    },
    {
      type: campaign.cpc < 2 ? ('success' as const) : ('warning' as const),
      title: campaign.cpc < 2 ? 'Cost-Effective Clicks' : 'CPC Optimization Opportunity',
      message: `Average CPC is $${campaign.cpc.toFixed(2)}`,
      recommendation: campaign.cpc < 2
        ? 'Your CPC is competitive. Consider increasing budget allocation to scale performance'
        : 'Try narrowing target audience or testing different ad formats to lower CPC',
    },
    {
      type: campaign.roi > 300 ? ('success' as const) : campaign.roi > 100 ? ('info' as const) : ('warning' as const),
      title: campaign.roi > 300 ? 'Exceptional ROI' : campaign.roi > 100 ? 'Good ROI' : 'ROI Needs Improvement',
      message: `Current ROI is ${campaign.roi.toFixed(1)}%`,
      recommendation: campaign.roi > 300
        ? 'Excellent performance! This campaign is a high-value asset. Consider increasing budget'
        : campaign.roi > 100
        ? 'Good ROI performance. Continue optimizing for sustained growth'
        : 'Review targeting, creative quality, and conversion paths to improve ROI',
    },
  ];
};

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

export default function CampaignViewPage() {
  const router = useRouter();
  const { t } = useTranslation();
  const { direction } = useLocale();
  const [showSidebar, setShowSidebar] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState<'impressions' | 'clicks' | 'conversions' | 'spend' | 'revenue'>('revenue');
  const [campaignId, setCampaignId] = useState<string | undefined>(undefined);

  // Get campaign ID from query parameter (client-side only for static export)
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const id = urlParams.get('id') || undefined;
      setCampaignId(id);
    }
  }, []);

  const campaign = campaignId ? MOCK_CAMPAIGNS[campaignId] : undefined;

  // Memoize daily data calculation
  const dailyData = useMemo(() => {
    return campaign ? generateDailyData(campaign) : [];
  }, [campaign]);

  const aiInsights = useMemo(() => {
    return campaign ? getAIInsights(campaign) : [];
  }, [campaign]);

  const handleLogout = () => {
    router.push('/admind/login');
  };

  // Show not found if campaign doesn't exist
  if (!campaignId || !campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Campaign Not Found</h1>
          <p className="text-gray-600 mb-4">Campaign ID: {campaignId || 'N/A'}</p>
          <button
            onClick={() => router.push('/admind/campaigns')}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Back to Campaigns
          </button>
        </div>
      </div>
    );
  }

  // Calculate additional metrics
  const avgDailySpend = campaign.spend / 30;
  const remainingBudget = campaign.budget - campaign.spend;
  const budgetUtilization = (campaign.spend / campaign.budget * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50" dir={direction}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => router.push('/admind/campaigns')}
                className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
              >
                {direction === 'rtl' ? 'رجوع ←' : '← ' + t('common.back')}
              </button>
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                title="Toggle sidebar"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="text-xl sm:text-2xl">📈</div>
              <h1 className="font-heading text-lg sm:text-xl md:text-2xl font-bold text-text-primary">
                {campaign.name}
              </h1>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <div className="hidden sm:block text-xs sm:text-sm text-text-secondary">
                {t('dashboard.welcome')}, <span className="font-medium text-text-primary">User</span>
              </div>
              <LanguageSwitcher />
              <button
                onClick={handleLogout}
                className="px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                {t('common.logout')}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Collapsible */}
        <motion.aside
          initial={{ width: showSidebar ? 280 : 0 }}
          animate={{ width: showSidebar ? 280 : 0 }}
          className="border-e border-gray-200 bg-white flex flex-col overflow-hidden"
        >
          {showSidebar && (
            <>
              {/* Campaign Info */}
              <div className="p-4 border-b border-gray-200">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                  Campaign Info
                </h3>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-gray-500">Platform</p>
                    <span className={`inline-flex items-center mt-1 px-2 py-1 rounded-full text-xs font-medium ${PLATFORM_COLORS[campaign.platform]}`}>
                      {campaign.platform}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Status</p>
                    <span className={`inline-flex items-center mt-1 px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[campaign.status]}`}>
                      {campaign.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Dates</p>
                    <p className="text-sm text-gray-900">
                      {new Date(campaign.startDate).toLocaleDateString()} - {new Date(campaign.endDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Budget Utilization</p>
                    <div className="mt-1">
                      <div className="flex justify-between text-xs text-gray-600 mb-1">
                        <span>{budgetUtilization}%</span>
                        <span>${remainingBudget.toLocaleString()} left</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-indigo-600 h-2 rounded-full transition-all"
                          style={{ width: `${budgetUtilization}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="p-4 border-t border-gray-200 mt-auto">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                  Quick Links
                </h3>
                <div className="space-y-1">
                  {[
                    { icon: '📊', label: 'Dashboard', link: '/admind/dashboard' },
                    { icon: '📈', label: 'Campaigns', link: '/admind/campaigns' },
                    { icon: '💬', label: 'Chat', link: '/admind/chatbot' },
                    { icon: '📥', label: 'Upload Data', link: '/admind/data-input' },
                    { icon: '⚙️', label: 'Settings', link: '/admind/settings' },
                  ].map((link) => (
                    <button
                      key={link.label}
                      onClick={() => router.push(link.link)}
                      className="w-full px-3 py-2 rounded-md text-start text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      <span className="me-2">{link.icon}</span>
                      {link.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </motion.aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Spend', value: `$${campaign.spend.toLocaleString()}`, icon: '💰', color: 'text-indigo-600' },
                { label: 'CTR', value: `${campaign.ctr}%`, icon: '📈', color: 'text-purple-600' },
                { label: 'CPC', value: `$${campaign.cpc.toFixed(2)}`, icon: '💵', color: 'text-blue-600' },
                { label: 'ROI', value: `${campaign.roi.toFixed(1)}%`, icon: '🚀', color: 'text-green-600' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm p-4 border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-text-secondary mb-1">{stat.label}</p>
                      <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                    <div className="text-2xl">{stat.icon}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Dr. Mind AI Analysis Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl shadow-xl overflow-hidden mb-8"
            >
              <div className="p-6 text-white">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl">
                    🧠
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl font-bold">Dr. Mind Analysis</h2>
                    <p className="text-indigo-100 text-sm">Campaign intelligence and recommendations</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {aiInsights.map((insight, index) => (
                    <div
                      key={index}
                      className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">
                          {insight.type === 'warning' ? '⚠️' : insight.type === 'success' ? '✓' : 'ℹ️'}
                        </span>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{insight.title}</h3>
                          <p className="text-sm text-indigo-100 mb-2">{insight.message}</p>
                          <div className="bg-white/20 rounded-md p-2">
                            <p className="text-xs font-medium mb-1">Recommendation:</p>
                            <p className="text-sm">{insight.recommendation}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Daily Performance Chart */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-text-primary">30-Day Performance Trend</h2>
                <div className="flex gap-2 mt-3">
                  {['impressions', 'clicks', 'conversions', 'spend', 'revenue'].map((metric) => (
                    <button
                      key={metric}
                      onClick={() => setSelectedMetric(metric as any)}
                      className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                        selectedMetric === metric
                          ? 'bg-indigo-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {metric.charAt(0).toUpperCase() + metric.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-6">
                <div className="h-64 flex items-end justify-between gap-1">
                  {dailyData.map((day, index) => {
                    const maxValue = Math.max(...dailyData.map(d => d[selectedMetric]));
                    const height = (day[selectedMetric] / maxValue) * 100;
                    return (
                      <div
                        key={index}
                        className="flex-1 bg-gradient-to-t from-indigo-600 to-purple-400 rounded-t-lg hover:from-indigo-700 hover:to-purple-500 transition-colors group relative"
                        style={{ height: `${height}%` }}
                      >
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                          {new Date(day.date).toLocaleDateString()}
                          <br />
                          {selectedMetric === 'spend' || selectedMetric === 'revenue' ? '$' : ''}
                          {day[selectedMetric].toLocaleString()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Detailed Metrics Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-text-primary">Detailed Metrics</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">Metric</th>
                      <th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                      <th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">Industry Avg</th>
                      <th className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {[
                      { label: 'Impressions', value: campaign.impressions.toLocaleString(), avg: 'N/A', status: 'good' },
                      { label: 'Clicks', value: campaign.clicks.toLocaleString(), avg: 'N/A', status: 'good' },
                      { label: 'CTR', value: `${campaign.ctr}%`, avg: '2.0%', status: campaign.ctr >= 2 ? 'excellent' : 'good' },
                      { label: 'CPC', value: `$${campaign.cpc.toFixed(2)}`, avg: '$2.00', status: campaign.cpc <= 2 ? 'excellent' : 'good' },
                      { label: 'Conversions', value: campaign.conversions.toLocaleString(), avg: 'N/A', status: 'good' },
                      { label: 'Conversion Rate', value: `${(campaign.conversions / campaign.clicks * 100).toFixed(2)}%`, avg: '4.0%', status: 'excellent' },
                      { label: 'Revenue', value: `$${campaign.revenue.toLocaleString()}`, avg: 'N/A', status: 'excellent' },
                      { label: 'ROI', value: `${campaign.roi.toFixed(1)}%`, avg: '200%', status: campaign.roi >= 200 ? 'excellent' : 'good' },
                    ].map((metric) => (
                      <tr key={metric.label} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">{metric.label}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{metric.value}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{metric.avg}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            metric.status === 'excellent' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {metric.status === 'excellent' ? '✓ Excellent' : '✓ Good'}
                          </span>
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
    </div>
  );
}


