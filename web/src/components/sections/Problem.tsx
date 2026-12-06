'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Section } from '@/components/ui';
import { PROBLEM_CONTENT } from '@/constants/content';
import { useTranslation } from '@/hooks/useTranslation';

interface ProblemProps {
  content?: typeof PROBLEM_CONTENT;
}

export const Problem: React.FC<ProblemProps> = ({ content = PROBLEM_CONTENT }) => {
  const { t } = useTranslation();
  
  const painPoints = [
    { id: '1', emoji: '⚙️', key: 'tooGeneric' },
    { id: '2', emoji: '🔧', key: 'tooComplex' },
    { id: '3', emoji: '🤔', key: 'tooDumb' },
  ];

  return (
    <Section id="problem" background="gray">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {t('landing.problem.title')}
          </h2>
          <p className="font-body text-xl text-text-secondary">
            {t('landing.problem.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {painPoints.map((pain, index) => (
            <motion.div
              key={pain.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true, margin: '-50px' }}
              className="bg-white rounded-2xl p-8 border-2 border-border text-center"
            >
              <div className="text-6xl mb-4 grayscale opacity-50">
                {pain.emoji}
              </div>
              <h3 className="font-heading text-xl font-semibold text-text-primary mb-3">
                {t(`landing.problem.painPoints.${pain.key}.title` as any)}
              </h3>
              <p className="font-body text-text-secondary">
                {t(`landing.problem.painPoints.${pain.key}.description` as any)}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="font-heading text-3xl md:text-4xl font-bold text-primary">
            {t('landing.problem.conclusion')}
          </p>
        </motion.div>
      </Container>
    </Section>
  );
};

