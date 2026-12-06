'use client';

import React from 'react';
import { Lightbulb, AlertTriangle, TrendingUp, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InsightCardProps {
    title: string;
    items: Record<string, string>;
    type: 'info' | 'warning' | 'success';
}

export function InsightCard({ title, items, type }: InsightCardProps) {
    const Icon = type === 'warning' ? AlertTriangle : type === 'success' ? TrendingUp : Lightbulb;
    const colorClass = type === 'warning' ? "bg-rose-50 border-rose-200" : type === 'success' ? "bg-emerald-50 border-emerald-200" : "bg-indigo-50 border-indigo-200";
    const iconColor = type === 'warning' ? "text-rose-600" : type === 'success' ? "text-emerald-600" : "text-indigo-600";
    const titleColor = type === 'warning' ? "text-rose-900" : type === 'success' ? "text-emerald-900" : "text-indigo-900";

    return (
        <div className={cn("p-6 rounded-2xl border transition-all hover:shadow-md", colorClass)}>
            <div className="flex items-center gap-3 mb-4">
                <Icon className={cn("w-6 h-6", iconColor)} />
                <h4 className={cn("font-bold text-lg", titleColor)}>{title}</h4>
            </div>
            <div className="space-y-3">
                {Object.entries(items).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center text-sm">
                        <span className="text-gray-600 font-medium capitalize">{key.replace(/_/g, ' ')}</span>
                        <span className="text-gray-900 font-bold">{value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function RecommendationList() {
    const recommendations = [
        { title: "Increase Budget on Google Ads", desc: "Highest ROI (7.12x) detected. Reallocate 15% from Meta Ads.", impact: "High" },
        { title: "Optimize Dubai Targeting", desc: "Exceptional performance in Dubai. Expand lookalike audiences.", impact: "High" },
        { title: "Refresh Meta Ad Creatives", desc: "CTR slowing down in Cairo. Update visuals to battle fatigue.", impact: "Medium" },
    ];

    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm mt-8">
            <div className="flex items-center gap-2 mb-6">
                <CheckCircle2 className="w-6 h-6 text-indigo-600" />
                <h3 className="text-xl font-bold text-gray-900">Recommended Actions</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {recommendations.map((rec, i) => (
                    <div key={i} className="p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors group">
                        <div className="flex items-center justify-between mb-2">
                            <span className={cn(
                                "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                rec.impact === 'High' ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-700"
                            )}>
                                {rec.impact} Impact
                            </span>
                        </div>
                        <h5 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{rec.title}</h5>
                        <p className="text-sm text-gray-500 mt-1 leading-relaxed">{rec.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
