'use client';

import React from 'react';
import Link from 'next/link';

export const LandingNav: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-14 py-5 border-b border-gray-100 bg-white/85 backdrop-blur-md">
      <Link href="/" className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black shadow-lg shadow-indigo-100">
          F
        </div>
        <span className="font-heading text-xl font-black tracking-tight text-gray-900">
          Flowera
        </span>
        <span className="hidden sm:inline-block text-[10px] uppercase tracking-[0.18em] text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-full px-2.5 py-[3px] font-bold">
          AI Automation
        </span>
      </Link>

      <div className="flex items-center gap-6">
        <a
          href="#services"
          className="hidden md:inline text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
        >
          Services
        </a>
        <a
          href="#features"
          className="hidden md:inline text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
        >
          Features
        </a>
        <Link
          href="/admind/login"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          Sign in
        </Link>
      </div>
    </nav>
  );
};
