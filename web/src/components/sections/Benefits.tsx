'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Section } from '@/components/ui';
import { BENEFITS_CONTENT } from '@/constants/content';
import { useTranslation } from '@/hooks/useTranslation';

interface BenefitsProps {
  content?: typeof BENEFITS_CONTENT;
}

export const Benefits: React.FC<BenefitsProps> = ({ content = BENEFITS_CONTENT }) => {
  const { t } = useTranslation();
  
  const benefits = [
    { id: '1', emoji: '📊', key: 'deeperInsights' },
    { id: '2', emoji: '⏰', key: 'timeFreedom' },
    { id: '3', emoji: '📈', key: 'betterResults' },
  ];

  return (
    <Section id="benefits" background="white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {t('landing.benefits.title')}
          </h2>
          <p className="font-body text-xl text-text-secondary">
            {t('landing.benefits.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.id}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.15,
                type: 'spring',
                stiffness: 100 
              }}
              viewport={{ once: true, margin: '-50px' }}
              className="text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="text-7xl mb-6 inline-block"
              >
                {benefit.emoji}
              </motion.div>
              <h3 className="font-heading text-2xl font-bold text-text-primary mb-4">
                {t(`landing.benefits.benefits.${benefit.key}.title` as any)}
              </h3>
              <p className="font-body text-lg text-text-secondary leading-relaxed">
                {t(`landing.benefits.benefits.${benefit.key}.description` as any)}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

