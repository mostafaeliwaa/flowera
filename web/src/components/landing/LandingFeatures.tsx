'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Brain, FileScan, MessageSquare, Layers, ShieldCheck } from 'lucide-react';

const FEATURES = [
  {
    icon: Activity,
    title: 'Real-time analytics',
    desc: 'Live dashboards surface what is moving the needle, the moment it happens.',
  },
  {
    icon: Brain,
    title: 'AI-driven recommendations',
    desc: 'Models trained on your data suggest next-best actions for every workflow.',
  },
  {
    icon: FileScan,
    title: 'Document intelligence',
    desc: 'Extract structured data from invoices, contracts, and forms automatically.',
  },
  {
    icon: MessageSquare,
    title: 'Conversational assistants',
    desc: 'Domain-tuned chatbots help your team ship work without context-switching.',
  },
  {
    icon: Layers,
    title: 'Built to scale',
    desc: 'Each module ships with its own database and infra — grow services independently.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure by default',
    desc: 'Authenticated APIs, isolated tenants, and audit-friendly logging across stacks.',
  },
];

export const LandingFeatures: React.FC = () => {
  return (
    <section
      id="features"
      className="relative px-6 md:px-14 py-20 md:py-28 border-t border-gray-100 bg-white"
    >
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <div className="text-[11px] uppercase tracking-[0.15em] font-bold text-emerald-600 mb-4">
          Why Flowera
        </div>
        <h2
          className="font-heading font-black text-gray-900 mb-3 leading-tight"
          style={{ fontSize: 'clamp(28px, 3vw, 44px)' }}
        >
          A platform built for outcomes
        </h2>
        <p className="text-[15px] leading-[1.7] text-gray-500 font-medium">
          Every feature is designed to remove friction from a real business
          workflow — not to add another dashboard to babysit.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
        {FEATURES.map((f, i) => {
          const Icon = f.icon;
          return (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group rounded-2xl border border-gray-100 bg-white p-6 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-50 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Icon size={20} />
              </div>
              <div className="font-heading text-lg font-black text-gray-900 mb-2">
                {f.title}
              </div>
              <p className="text-[13.5px] leading-[1.7] text-gray-500 font-medium">
                {f.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
