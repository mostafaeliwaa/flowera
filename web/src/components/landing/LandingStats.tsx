'use client';

import React from 'react';

const STATS = [
  { val: '2', lbl: 'AI Services' },
  { val: '100%', lbl: 'AI-Powered' },
  { val: 'Real-time', lbl: 'Analytics' },
  { val: '∞', lbl: 'Scalable' },
];

export const LandingStats: React.FC = () => {
  return (
    <div className="bg-white border-y border-gray-100">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
        {STATS.map((s) => (
          <div key={s.lbl} className="text-center px-6 py-8">
            <div className="font-heading text-3xl md:text-[32px] font-black leading-none text-gray-900 mb-1.5">
              {s.val}
            </div>
            <div className="text-[11px] md:text-xs uppercase tracking-[0.12em] font-bold text-gray-400">
              {s.lbl}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
