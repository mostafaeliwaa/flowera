'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { BarChart3, Package, ChevronRight } from 'lucide-react';

const card = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const LandingServices: React.FC = () => {
  return (
    <section id="services" className="px-6 md:px-14 py-20 md:py-28 bg-[#fcfdfe]">
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <div className="text-[11px] uppercase tracking-[0.15em] font-bold text-indigo-600 mb-4">
          Our Services
        </div>
        <h2
          className="font-heading font-black text-gray-900 mb-3 leading-tight"
          style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}
        >
          Choose Your Intelligence Module
        </h2>
        <p className="text-[15px] leading-[1.7] text-gray-500 font-medium">
          Each service operates independently with its own login, database, and AI
          engine. Pick the one that fits your team.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-7 max-w-5xl mx-auto">
        {/* Marketing Intelligence */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={card}
          transition={{ duration: 0.5 }}
          className="group relative overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-10 transition-all duration-500 hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-100"
        >
          <div className="absolute -top-10 -right-10 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500 rotate-12">
            <BarChart3 size={240} className="text-indigo-600" />
          </div>

          <div className="relative w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-indigo-100/50">
            <BarChart3 size={26} />
          </div>
          <div className="relative text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 mb-2">
            Service 01 · Marketing
          </div>
          <h3 className="relative font-heading text-3xl font-black text-gray-900 mb-4 leading-tight">
            Marketing Intelligence
          </h3>
          <p className="relative text-[14px] leading-[1.7] text-gray-500 font-medium mb-7">
            Analyze campaign performance, surface success patterns, and get
            AI-powered recommendations to build stronger marketing campaigns.
          </p>
          <ul className="relative flex flex-col gap-2.5 mb-8">
            {[
              'Campaign performance & ROI analysis',
              'Success-pattern detection',
              'AI-powered recommendation engine',
              'AI chatbot for marketing support',
              'Insights to power future campaigns',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-[13px] text-gray-600 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <Link
            href="/admind/login"
            className="relative inline-flex items-center justify-between w-full rounded-2xl bg-indigo-600 text-white px-6 py-3.5 text-sm font-black uppercase tracking-wider transition-all hover:bg-indigo-700 group-hover:shadow-lg group-hover:shadow-indigo-200"
          >
            <span>Launch Marketing</span>
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Inventory Intelligence */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={card}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="group relative overflow-hidden rounded-[2rem] border border-gray-100 bg-white p-10 transition-all duration-500 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-100"
        >
          <div className="absolute -top-10 -right-10 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500 rotate-12">
            <Package size={240} className="text-emerald-600" />
          </div>

          <div className="relative w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-emerald-100/50">
            <Package size={26} />
          </div>
          <div className="relative text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 mb-2">
            Service 02 · Inventory
          </div>
          <h3 className="relative font-heading text-3xl font-black text-gray-900 mb-4 leading-tight">
            Inventory Intelligence
          </h3>
          <p className="relative text-[14px] leading-[1.7] text-gray-500 font-medium mb-7">
            Manage inventory smarter with AI forecasting, automated invoice
            scanning, stock tracking, and intelligent order detection.
          </p>
          <ul className="relative flex flex-col gap-2.5 mb-8">
            {[
              'Inventory performance & trend analysis',
              'Invoice scanning — extract products via AI',
              'Smart stock search & monitoring',
              'Order detection & automation',
              'AI chatbot for inventory assistance',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-[13px] text-gray-600 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>
          <Link
            href="/supplymind/login"
            className="relative inline-flex items-center justify-between w-full rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-100 px-6 py-3.5 text-sm font-black uppercase tracking-wider transition-all hover:bg-emerald-600 hover:text-white hover:border-emerald-600 group-hover:shadow-lg group-hover:shadow-emerald-200"
          >
            <span>Launch Inventory</span>
            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};
