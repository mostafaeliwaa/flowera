'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';
import { AD_MIND_PROBLEM } from '@/constants/adMindContent';

export const AdMindProblem: React.FC = () => {
  const { t } = useTranslation();
  const painPoints = AD_MIND_PROBLEM.painPoints.map((pain, idx) => ({
    ...pain,
    titleKey: idx === 0 ? 'manualAnalysis' : idx === 1 ? 'blindOptimization' : 'scatteredData'
  }));

  return (
    <section className="bg-gray-50 py-20 md:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t('admind.problem.title')}
          </h2>
          <p className="font-body text-xl text-gray-600">
            {t('admind.problem.subtitle')}
          </p>
        </motion.div>

        {/* Pain Points */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {painPoints.map((pain, index) => (
            <motion.div
              key={pain.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: '-50px' }}
              className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-purple-300 transition-all shadow-sm hover:shadow-lg"
            >
              <div className="text-6xl mb-4">{pain.emoji}</div>
              <h3 className="font-heading text-xl font-semibold text-gray-900 mb-3">
                {t(`admind.problem.painPoints.${pain.titleKey}.title` as any)}
              </h3>
              <p className="font-body text-gray-600 leading-relaxed">
                {t(`admind.problem.painPoints.${pain.titleKey}.description` as any)}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Conclusion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-1">
            <div className="bg-gray-50 rounded-xl px-8 py-6">
              <p className="font-heading text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {t('admind.problem.conclusion')}
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

