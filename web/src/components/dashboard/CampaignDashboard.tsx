'use client';

import React, { useMemo } from 'react';
import dynamic from 'next/dynamic';
import { Loader2, TrendingUp, DollarSign, Target, PieChart, BarChart, Globe, Users } from 'lucide-react';
import { CampaignAnalytics, CampaignData } from '@/lib/campaign-analytics';

// Plotly must be dynamically imported for Next.js SSR compatibility
const Plot = dynamic(() => import('react-plotly.js'), { 
    ssr: false,
    loading: () => <div className="h-full w-full flex items-center justify-center bg-gray-50 rounded-3xl animate-pulse"><Loader2 className="animate-spin text-indigo-400" /></div>
});

interface CampaignDashboardProps {
    data: { Cleaned_data: CampaignData[] };
    type: 'post' | 'ongoing';
}

const CampaignDashboard: React.FC<CampaignDashboardProps> = ({ data, type }) => {
    const rawData = data.Cleaned_data || [];

    // 1. Process Data using Analytics Engine
    const platformData = useMemo(() => CampaignAnalytics.aggregateByPlatform(rawData), [rawData]);
    const locationData = useMemo(() => CampaignAnalytics.aggregateByLocation(rawData), [rawData]);
    const ageData = useMemo(() => CampaignAnalytics.aggregateByDemographic(rawData, 'Age_Group'), [rawData]);
    const genderData = useMemo(() => CampaignAnalytics.aggregateByDemographic(rawData, 'Gender'), [rawData]);
    const interestData = useMemo(() => CampaignAnalytics.aggregateByDemographic(rawData, 'interest'), [rawData]);
    const objectiveData = useMemo(() => CampaignAnalytics.aggregateByObjective(rawData), [rawData]);

    if (rawData.length === 0) {
        return (
            <div className="py-20 text-center bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
                <p className="text-gray-500 font-bold">No detailed platform data available for this analysis.</p>
            </div>
        );
    }

    return (
        <div className="space-y-12">
            {/* Row 1: Platform & Cost Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 1. Platform Performance Comparison */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-6">
                        <BarChart className="text-indigo-600" size={24} />
                        <h3 className="text-xl font-bold text-gray-900">Platform Performance</h3>
                    </div>
                    <div className="h-[400px]">
                        <Plot
                            data={[
                                {
                                    x: platformData.map(p => p.name),
                                    y: platformData.map(p => p.revenue),
                                    name: 'Revenue',
                                    type: 'bar',
                                    marker: { color: '#4f46e5' }
                                },
                                {
                                    x: platformData.map(p => p.name),
                                    y: platformData.map(p => p.budget),
                                    name: 'Budget Spent',
                                    type: 'bar',
                                    marker: { color: '#ec4899' }
                                },
                                {
                                    x: platformData.map(p => p.name),
                                    y: platformData.map(p => p.roi),
                                    name: 'ROI',
                                    type: 'scatter',
                                    yaxis: 'y2',
                                    line: { color: '#10b981', width: 3 },
                                    marker: { size: 8 }
                                }
                            ]}
                            layout={{
                                autosize: true,
                                margin: { l: 60, r: 60, t: 10, b: 80 },
                                barmode: 'group',
                                paper_bgcolor: 'rgba(0,0,0,0)',
                                plot_bgcolor: 'rgba(0,0,0,0)',
                                legend: { orientation: 'h', y: -0.2 },
                                font: { family: 'inherit' },
                                xaxis: { tickangle: -45 },
                                yaxis: { title: { text: 'Amount ($)' }, gridcolor: '#f1f5f9' },
                                yaxis2: { title: { text: 'ROI (x)' }, overlaying: 'y', side: 'right', showgrid: false }
                            }}
                            config={{ responsive: true, displayModeBar: false }}
                            className="w-full h-full"
                        />
                    </div>
                </div>

                {/* 2. Cost Metrics by Platform */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-6">
                        <Target className="text-rose-500" size={24} />
                        <h3 className="text-xl font-bold text-gray-900">Cost Efficiency Metrics</h3>
                    </div>
                    <div className="h-[400px]">
                        <Plot
                            data={[
                                {
                                    x: platformData.map(p => p.name),
                                    y: platformData.map(p => p.cpa),
                                    name: 'Avg CPA',
                                    type: 'bar',
                                    marker: { color: '#f59e0b' }
                                },
                                {
                                    x: platformData.map(p => p.name),
                                    y: platformData.map(p => p.cpc),
                                    name: 'Avg CPC',
                                    type: 'bar',
                                    marker: { color: '#6366f1' }
                                },
                                {
                                    x: platformData.map(p => p.name),
                                    y: platformData.map(p => p.ctr),
                                    name: 'CTR (%)',
                                    type: 'scatter',
                                    yaxis: 'y2',
                                    line: { color: '#8b5cf6', dash: 'dot' }
                                }
                            ]}
                            layout={{
                                autosize: true,
                                margin: { l: 60, r: 60, t: 10, b: 80 },
                                barmode: 'group',
                                paper_bgcolor: 'rgba(0,0,0,0)',
                                plot_bgcolor: 'rgba(0,0,0,0)',
                                legend: { orientation: 'h', y: -0.2 },
                                font: { family: 'inherit' },
                                xaxis: { tickangle: -45 },
                                yaxis: { title: { text: 'Cost ($)' }, gridcolor: '#f1f5f9' },
                                yaxis2: { title: { text: 'CTR (%)' }, overlaying: 'y', side: 'right', showgrid: false }
                            }}
                            config={{ responsive: true, displayModeBar: false }}
                            className="w-full h-full"
                        />
                    </div>
                </div>
            </div>

            {/* Row 2: Geographic & Demographic */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 3. Geographic Performance */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-6">
                        <Globe className="text-indigo-600" size={24} />
                        <h3 className="text-xl font-bold text-gray-900">Geographic Revenue Distribution</h3>
                    </div>
                    <div className="h-[400px]">
                        <Plot
                            data={[
                                {
                                    labels: locationData.map(l => l.location),
                                    values: locationData.map(l => l.revenue),
                                    type: 'pie',
                                    hole: 0.4,
                                    marker: { colors: ['#4f46e5', '#818cf8', '#c7d2fe', '#e0e7ff'] }
                                }
                            ]}
                            layout={{
                                autosize: true,
                                margin: { l: 20, r: 20, t: 10, b: 20 },
                                paper_bgcolor: 'rgba(0,0,0,0)',
                                plot_bgcolor: 'rgba(0,0,0,0)',
                                showlegend: true,
                                font: { family: 'inherit' }
                            }}
                            config={{ responsive: true, displayModeBar: false }}
                            className="w-full h-full"
                        />
                    </div>
                </div>

                {/* 4. Age Group Breakdown */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-6">
                        <Users className="text-purple-600" size={24} />
                        <h3 className="text-xl font-bold text-gray-900">Revenue vs Budget by Age</h3>
                    </div>
                    <div className="h-[400px]">
                        <Plot
                            data={[
                                {
                                    x: ageData.map(a => a.label),
                                    y: ageData.map(a => a.revenue),
                                    name: 'Revenue',
                                    type: 'bar',
                                    marker: { color: '#a855f7' }
                                },
                                {
                                    x: ageData.map(a => a.label),
                                    y: ageData.map(a => a.budget),
                                    name: 'Budget',
                                    type: 'bar',
                                    marker: { color: '#e9d5ff' }
                                }
                            ]}
                            layout={{
                                autosize: true,
                                margin: { l: 60, r: 20, t: 10, b: 40 },
                                barmode: 'group',
                                paper_bgcolor: 'rgba(0,0,0,0)',
                                plot_bgcolor: 'rgba(0,0,0,0)',
                                font: { family: 'inherit' }
                            }}
                            config={{ responsive: true, displayModeBar: false }}
                            className="w-full h-full"
                        />
                    </div>
                </div>
            </div>

            {/* Row 3: Objectives & Interests */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 5. Objective-based ROI */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-6">
                        <Target className="text-emerald-600" size={24} />
                        <h3 className="text-xl font-bold text-gray-900">Objective Performance (ROI)</h3>
                    </div>
                    <div className="h-[400px]">
                        <Plot
                            data={[
                                {
                                    x: objectiveData.map(o => o.objective),
                                    y: objectiveData.map(o => o.avg_roi),
                                    type: 'bar',
                                    marker: { 
                                        color: objectiveData.map(o => o.avg_roi >= 1.0 ? '#10b981' : '#f43f5e'),
                                        line: { width: 1, color: '#fff' }
                                    }
                                }
                            ]}
                            layout={{
                                autosize: true,
                                margin: { l: 60, r: 20, t: 10, b: 60 },
                                paper_bgcolor: 'rgba(0,0,0,0)',
                                plot_bgcolor: 'rgba(0,0,0,0)',
                                font: { family: 'inherit' },
                                shapes: [
                                    {
                                        type: 'line',
                                        x0: -0.5,
                                        x1: objectiveData.length - 0.5,
                                        y0: 1.0,
                                        y1: 1.0,
                                        line: { color: '#94a3b8', dash: 'dash', width: 2 }
                                    }
                                ]
                            }}
                            config={{ responsive: true, displayModeBar: false }}
                            className="w-full h-full"
                        />
                    </div>
                </div>

                {/* 6. Top 10 Interests */}
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                    <div className="flex items-center gap-3 mb-6">
                        <TrendingUp className="text-indigo-600" size={24} />
                        <h3 className="text-xl font-bold text-gray-900">Top 10 Interests by Revenue</h3>
                    </div>
                    <div className="h-[400px]">
                        <Plot
                            data={[
                                {
                                    x: interestData.slice(0, 10).map(i => i.revenue),
                                    y: interestData.slice(0, 10).map(i => i.label),
                                    type: 'bar',
                                    orientation: 'h',
                                    marker: { color: '#6366f1' }
                                }
                            ]}
                            layout={{
                                autosize: true,
                                margin: { l: 120, r: 20, t: 10, b: 40 },
                                paper_bgcolor: 'rgba(0,0,0,0)',
                                plot_bgcolor: 'rgba(0,0,0,0)',
                                font: { family: 'inherit' },
                                yaxis: { automargin: true }
                            }}
                            config={{ responsive: true, displayModeBar: false }}
                            className="w-full h-full"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CampaignDashboard;
