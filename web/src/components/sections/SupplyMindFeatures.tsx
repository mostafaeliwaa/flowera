'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Section, Card } from '@/components/ui';
import { SUPPLY_MIND_FEATURES } from '@/constants/supplyMindContent';

export const SupplyMindFeatures: React.FC = () => {
  return (
    <Section id="features" background="white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {SUPPLY_MIND_FEATURES.title}
          </h2>
          <p className="font-body text-xl text-text-secondary">
            {SUPPLY_MIND_FEATURES.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SUPPLY_MIND_FEATURES.features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true, margin: '-50px' }}
            >
              <Card hover className="h-full">
                <div className="text-center">
                  <div className="text-6xl mb-4">{feature.icon}</div>
                  <h3 className="font-heading text-xl font-semibold text-text-primary mb-3">
                    {feature.title}
                  </h3>
                  <p className="font-body text-text-secondary leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
};

