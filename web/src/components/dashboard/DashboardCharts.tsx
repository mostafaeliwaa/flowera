'use client';

import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Line,
    ComposedChart,
    Cell
} from 'recharts';

interface ChartProps {
    data?: any;
    height?: number;
}

export function PlatformComparisonChart({ data, height = 400 }: ChartProps) {
    if (!data || !data.x) return <div className="h-64 flex items-center justify-center text-gray-400">No data available</div>;

    const chartData = data.x.map((label: string, index: number) => {
        const obj: any = { name: label };
        data.datasets.forEach((dataset: any) => {
            obj[dataset.name] = dataset.data[index];
        });
        return obj;
    });

    return (
        <div className="w-full bg-white p-6 rounded-2xl border border-gray-200 shadow-sm" style={{ height }}>
            <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
                {data.title}
            </h3>
            <ResponsiveContainer width="100%" height="90%">
                <ComposedChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        dy={10}
                    />
                    <YAxis
                        yAxisId="left"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        tickFormatter={(value) => `$${value > 1000 ? (value / 1000) + 'k' : value}`}
                    />
                    <YAxis
                        yAxisId="right"
                        orientation="right"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        tickFormatter={(value) => `${value}x`}
                    />
                    <Tooltip
                        cursor={{ fill: '#f9fafb' }}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
                    <Bar yAxisId="left" dataKey="Revenue" fill="#1e40af" radius={[4, 4, 0, 0]} barSize={40} />
                    <Bar yAxisId="left" dataKey="Budget Spent" fill="#ec4899" radius={[4, 4, 0, 0]} barSize={40} />
                    <Line yAxisId="right" type="monotone" dataKey="ROI" stroke="#00ff88" strokeWidth={3} dot={{ r: 6, fill: '#00ff88', strokeWidth: 2, stroke: '#fff' }} />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
}

export function CostMetricsChart({ data, height = 400 }: ChartProps) {
    if (!data || !data.x) return <div className="h-64 flex items-center justify-center text-gray-400">No data available</div>;

    const chartData = data.x.map((label: string, index: number) => {
        const obj: any = { name: label };
        data.datasets.forEach((dataset: any) => {
            obj[dataset.name] = dataset.data[index];
        });
        return obj;
    });

    return (
        <div className="w-full bg-white p-6 rounded-2xl border border-gray-200 shadow-sm" style={{ height }}>
            <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
                {data.title}
            </h3>
            <ResponsiveContainer width="100%" height="90%">
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        tickFormatter={(value) => `$${value}`}
                    />
                    <Tooltip
                        cursor={{ fill: '#f9fafb' }}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
                    <Bar dataKey="CPA" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

export function LocationPerformanceChart({ data, height = 400 }: ChartProps) {
    if (!data || !data.x) return <div className="h-64 flex items-center justify-center text-gray-400">No data available</div>;

    const chartData = data.x.map((label: string, index: number) => ({
        name: label,
        ROI: data.data[index]
    }));

    return (
        <div className="w-full bg-white p-6 rounded-2xl border border-gray-200 shadow-sm" style={{ height }}>
            <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
                {data.title}
            </h3>
            <ResponsiveContainer width="100%" height="90%">
                <BarChart data={chartData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
                    <XAxis
                        type="number"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        tickFormatter={(value) => `${value}x`}
                    />
                    <YAxis
                        dataKey="name"
                        type="category"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#6b7280', fontSize: 12 }}
                        width={80}
                    />
                    <Tooltip
                        cursor={{ fill: '#f9fafb' }}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="ROI" fill="#8b5cf6" radius={[0, 4, 4, 0]} barSize={30}>
                        {chartData.map((entry: any, index: number) => (
                            <Cell key={`cell-${index}`} fill={'#8b5cf6'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
