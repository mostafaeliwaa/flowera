'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Section } from '@/components/ui';
import { SOLUTION_CONTENT } from '@/constants/content';
import { useTranslation } from '@/hooks/useTranslation';

interface SolutionProps {
  content?: typeof SOLUTION_CONTENT;
}

export const Solution: React.FC<SolutionProps> = ({ content = SOLUTION_CONTENT }) => {
  const { t } = useTranslation();
  
  const features = [
    { id: '1', key: 'domainExpert' },
    { id: '2', key: 'actuallyIntelligent' },
    { id: '3', key: 'readyToUse' },
  ];

  return (
    <Section id="solution" background="white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-block mb-6"
          >
            <div className="text-7xl">✨</div>
          </motion.div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {t('landing.solution.title')}
          </h2>
          <p className="font-heading text-2xl text-primary mb-6">
            {t('landing.solution.subtitle')}
          </p>
          <p className="font-body text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {t('landing.solution.description')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: '-50px' }}
              className="relative"
            >
              <div className="bg-gradient-primary rounded-2xl p-8 text-white h-full">
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-2xl font-bold text-primary">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3 mt-2">
                  {t(`landing.solution.features.${feature.key}.title` as any)}
                </h3>
                <p className="opacity-90">
                  {t(`landing.solution.features.${feature.key}.description` as any)}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

