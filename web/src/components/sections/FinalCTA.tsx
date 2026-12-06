'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container, Section, Button } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';

interface CTAContent {
  title: string;
  subtitle: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  loginHref?: string;
}

interface FinalCTAProps {
  content?: CTAContent;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ content }) => {
  const { t } = useTranslation();

  return (
    <Section id="get-started" background="white">
      <Container>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative overflow-hidden"
        >
          <div className="bg-gradient-primary rounded-3xl p-12 md:p-16 text-center text-white relative">
            {/* Decorative elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute top-4 right-4 text-4xl opacity-20"
            >
              ✨
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute bottom-4 left-4 text-4xl opacity-20"
            >
              🚀
            </motion.div>

            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
              {content?.title || t('landing.finalCta.title')}
            </h2>
            <p className="font-body text-xl md:text-2xl mb-8 opacity-90 max-w-2xl mx-auto">
              {content?.subtitle || t('landing.finalCta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                href={content?.primaryHref || t('landing.finalCta.primaryHref')}
                className="bg-white text-primary hover:bg-gray-50"
              >
                {content?.primaryCta || t('landing.finalCta.primaryCta')}
              </Button>
              <Button
                variant="outline"
                size="lg"
                href={content?.secondaryHref || t('landing.finalCta.secondaryHref')}
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                {content?.secondaryCta || t('landing.finalCta.secondaryCta')}
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
};

