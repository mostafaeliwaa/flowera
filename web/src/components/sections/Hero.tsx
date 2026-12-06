'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui';
import { Button } from '@/components/ui';
import { HERO_CONTENT } from '@/constants/content';
import { useTranslation } from '@/hooks/useTranslation';

type HeroContent = typeof HERO_CONTENT & {
  loginHref?: string;
  loginText?: string;
};

interface HeroProps {
  content?: HeroContent;
  emojis?: string[];
}

export const Hero: React.FC<HeroProps> = ({ 
  content = HERO_CONTENT as HeroContent,
  emojis = ['⚡', '🤖', '🎯']
}) => {
  const { t } = useTranslation();
  
  return (
    <section className="bg-white py-20 md:py-32 min-h-[80vh] flex items-center">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight">
            {t('landing.hero.headline')}
          </h1>
          <p className="font-body text-xl md:text-2xl text-text-secondary mb-8 leading-relaxed max-w-2xl mx-auto">
            {t('landing.hero.subtext')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={t('landing.hero.ctaHref')} size="lg">
              {t('landing.hero.ctaText')}
            </Button>
            {content.loginHref && (
              <Button href={content.loginHref} variant="outline" size="lg">
                {content.loginText || t('common.login')}
              </Button>
            )}
          </div>

          {/* Simple Decorative Elements */}
          <div className="mt-16 flex justify-center gap-8 opacity-40">
            {emojis.map((emoji, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.4, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="text-6xl"
              >
                {emoji}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

