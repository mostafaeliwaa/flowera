'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui';
import { AD_MIND_SOLUTION } from '@/constants/adMindContent';

export const AdMindSolution: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 py-20 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="text-7xl">🧠</div>
          </motion.div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {AD_MIND_SOLUTION.title}
          </h2>
          <p className="font-heading text-2xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">
            {AD_MIND_SOLUTION.subtitle}
          </p>
          <p className="font-body text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            {AD_MIND_SOLUTION.description}
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {AD_MIND_SOLUTION.features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: '-50px' }}
              className="relative group"
            >
              <div className="relative h-full">
                {/* Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                
                {/* Content Card */}
                <div className="relative bg-white rounded-2xl p-8 border-2 border-transparent group-hover:border-purple-300 transition-all shadow-lg group-hover:shadow-2xl h-full">
                  {/* Number Badge */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-xl font-bold text-white">
                      {index + 1}
                    </span>
                  </div>
                  
                  <h3 className="font-heading text-xl font-semibold mb-3 mt-4 text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Hover Effect Indicator */}
                  <div className="mt-6 flex items-center text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">Learn more</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

