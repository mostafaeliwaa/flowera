'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Section, Card } from '@/components/ui';
import { SERVICES } from '@/constants/content';
import { useTranslation } from '@/hooks/useTranslation';
import type { Service } from '@/types';

const ServiceCard: React.FC<{ service: Service; index: number }> = ({
  service,
  index,
}) => {
  const { t } = useTranslation();
  
  // Get translated service data
  const getServiceTranslation = (serviceId: string) => {
    const translationMap: Record<string, string> = {
      'ad-mind': 'landing.services.services.adMind',
      'supply-mind': 'landing.services.services.supplyMind',
      'hr-flow': 'landing.services.services.hrFlow',
    };
    return translationMap[serviceId] || '';
  };

  const serviceTranslationKey = getServiceTranslation(service.id);
  const serviceName = serviceTranslationKey ? t(`${serviceTranslationKey}.name` as any) : service.name;
  const serviceDescription = serviceTranslationKey ? t(`${serviceTranslationKey}.description` as any) : service.description;

  const cardContent = (
    <div className="text-center h-full flex flex-col">
      <div className="text-6xl mb-4">{service.icon}</div>
      <h3 className="font-heading text-2xl font-semibold text-text-primary mb-3">
        {serviceName}
      </h3>
      <p className="font-body text-text-secondary mb-4 leading-relaxed flex-grow">
        {serviceDescription}
      </p>
      <span
        className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
          service.status === 'active'
            ? 'bg-green-100 text-green-700'
            : 'bg-blue-100 text-blue-700'
        }`}
      >
        {service.status === 'active' ? t('landing.services.status.active') : t('landing.services.status.comingSoon')}
      </span>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-50px' }}
      className="h-full"
    >
      {service.href ? (
        <a href={service.href} className="block h-full">
          <Card hover className="h-full">{cardContent}</Card>
        </a>
      ) : (
        <Card hover className="h-full">{cardContent}</Card>
      )}
    </motion.div>
  );
};

export const Services: React.FC = () => {
  const { t } = useTranslation();

  return (
    <Section id="services" background="gray">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mb-4">
            {t('landing.services.title')}
          </h2>
          <p className="font-body text-xl text-text-secondary">
            {t('landing.services.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  );
};

