'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MetricProps {
    label: string;
    value: string;
    icon: LucideIcon;
    trend?: string;
    trendType?: 'up' | 'down';
    color: string;
}

export function MetricCard({ label, value, icon: Icon, trend, trendType, color }: MetricProps) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">{label}</p>
                    <h4 className="text-2xl font-bold text-gray-900">{value}</h4>
                    {trend && (
                        <div className={cn(
                            "flex items-center gap-1 mt-2 text-xs font-semibold",
                            trendType === 'up' ? "text-emerald-600" : "text-rose-600"
                        )}>
                            <span>{trendType === 'up' ? '↗' : '↘'}</span>
                            <span>{trend}</span>
                        </div>
                    )}
                </div>
                <div className={cn("p-3 rounded-xl", color)}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>
        </div>
    );
}
