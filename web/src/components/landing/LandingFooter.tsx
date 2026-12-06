'use client';

import React from 'react';
import Link from 'next/link';

export const LandingFooter: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-gray-100 bg-white px-6 md:px-14 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-black text-sm">
          F
        </div>
        <span className="font-heading text-lg font-black text-gray-900">Flowera</span>
        <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-gray-400">
          AI Automation
        </span>
      </div>
      <div className="flex items-center gap-6 text-[13px] font-medium text-gray-500">
        <Link href="/admind/login" className="hover:text-indigo-600 transition-colors">
          Marketing
        </Link>
        <Link href="/supplymind/login" className="hover:text-emerald-600 transition-colors">
          Inventory
        </Link>
        <span className="text-gray-400">© {year} Flowera. All rights reserved.</span>
      </div>
    </footer>
  );
};
