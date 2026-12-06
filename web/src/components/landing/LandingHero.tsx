'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export const LandingHero: React.FC = () => {
  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 md:px-14 pt-20 pb-20 md:pt-28 md:pb-24 min-h-[72vh] overflow-hidden">
      {/* Soft radial wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 30%, rgba(99,102,241,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(16,185,129,0.06) 0%, transparent 45%), radial-gradient(circle at 60% 90%, rgba(99,102,241,0.05) 0%, transparent 45%)',
        }}
      />
      {/* Grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(17,24,39,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(17,24,39,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage:
            'radial-gradient(ellipse at center, black 0%, transparent 70%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, black 0%, transparent 70%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative inline-flex items-center gap-2 mb-7 px-4 py-1.5 rounded-full border border-indigo-100 bg-indigo-50"
      >
        <Sparkles size={13} className="text-indigo-600" />
        <span className="text-[11px] uppercase tracking-[0.15em] text-indigo-600 font-bold">
          Next-generation Business Automation
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative font-heading font-black tracking-tight leading-[1.05] text-gray-900 mb-6 max-w-4xl"
        style={{ fontSize: 'clamp(40px, 5.5vw, 76px)' }}
      >
        Intelligence That{' '}
        <span className="bg-gradient-to-br from-indigo-600 via-indigo-500 to-emerald-500 bg-clip-text text-transparent">
          Drives Growth
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative max-w-xl text-base md:text-lg leading-[1.7] text-gray-500 font-medium mb-10"
      >
        We build AI-powered automation for modern businesses — replacing repetitive
        work with intelligent systems that learn, adapt, and scale.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative flex flex-wrap justify-center gap-3"
      >
        <Link
          href="/admind/login"
          className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-indigo-600 text-white text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200 hover:-translate-y-0.5 transition-all duration-200"
        >
          Get Started
          <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <a
          href="#services"
          className="inline-flex items-center px-7 py-3.5 rounded-2xl bg-white border border-gray-200 text-gray-700 text-sm font-bold hover:border-indigo-200 hover:text-indigo-600 hover:bg-indigo-50/50 transition-colors"
        >
          Explore Services
        </a>
      </motion.div>
    </section>
  );
};
