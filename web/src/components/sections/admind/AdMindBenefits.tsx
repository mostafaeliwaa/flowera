'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui';
import { AD_MIND_BENEFITS } from '@/constants/adMindContent';

export const AdMindBenefits: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 py-20 md:py-32 text-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-20"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            {AD_MIND_BENEFITS.title}
          </h2>
          <p className="font-body text-xl text-purple-200 max-w-2xl mx-auto">
            {AD_MIND_BENEFITS.subtitle}
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {AD_MIND_BENEFITS.benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true, margin: '-50px' }}
              className="relative group"
            >
              {/* Gradient Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500" />
              
              {/* Content Card */}
              <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:border-white/40 transition-all h-full">
                {/* Emoji */}
                <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform">
                  {benefit.emoji}
                </div>
                
                {/* Title */}
                <h3 className="font-heading text-2xl font-bold mb-4">
                  {benefit.title}
                </h3>
                
                {/* Description */}
                <p className="text-purple-100 leading-relaxed">
                  {benefit.description}
                </p>
                
                {/* Decorative Line */}
                <div className="mt-6 w-12 h-1 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: '90%', label: 'Time Saved' },
            { value: '3x', label: 'Better ROI' },
            { value: '24/7', label: 'Monitoring' },
            { value: '100%', label: 'Automated' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-sm text-purple-200 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

