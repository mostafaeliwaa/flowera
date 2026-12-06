'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Section } from '@/components/ui';
import { HOW_IT_WORKS } from '@/constants/content';
import { useTranslation } from '@/hooks/useTranslation';

interface HowItWorksProps {
  content?: typeof HOW_IT_WORKS;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ content = HOW_IT_WORKS }) => {
  const { t } = useTranslation();
  
  const steps = [
    { id: '1', number: '01', icon: '🎯', key: 'step1' },
    { id: '2', number: '02', icon: '🔗', key: 'step2' },
    { id: '3', number: '03', icon: '🤖', key: 'step3' },
    { id: '4', number: '04', icon: '⚡', key: 'step4' },
  ];

  return (
    <Section id="how-it-works" background="gray">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary">
            {t('landing.howItWorks.title')}
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true, margin: '-50px' }}
              className="relative mb-12 last:mb-0"
            >
              <div className="flex items-start gap-6">
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-3xl">{step.icon}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-heading text-primary text-sm font-bold">
                      STEP {step.number}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-text-primary mb-3">
                    {t(`landing.howItWorks.steps.${step.key}.title` as any)}
                  </h3>
                  <p className="font-body text-text-secondary text-lg">
                    {t(`landing.howItWorks.steps.${step.key}.description` as any)}
                  </p>
                </div>
              </div>

              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className="absolute left-10 top-20 w-0.5 h-12 bg-border -bottom-12" />
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

