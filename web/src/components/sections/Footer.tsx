'use client';

import React from 'react';
import { Container, LanguageSwitcher } from '@/components/ui';
import { FOOTER_LINKS, FOOTER_TEXT } from '@/constants/content';
import { useTranslation } from '@/hooks/useTranslation';

export const Footer: React.FC = () => {
  const { t } = useTranslation();
  
  const footerLinks = [
    { label: t('landing.footer.links.about'), href: '#about' },
    { label: t('landing.footer.links.contact'), href: '#contact' },
    { label: t('landing.footer.links.github'), href: '#' },
    { label: t('landing.footer.links.linkedin'), href: '#' },
  ];

  return (
    <footer className="bg-card py-12 border-t border-border">
      <Container>
        <div className="flex flex-col items-center space-y-6">
          {/* Logo/Brand */}
          <div className="flex items-center space-x-2">
            <span className="text-3xl">🌊</span>
            <span className="font-heading text-2xl font-bold text-text-primary">
              Flow Era
            </span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-body text-text-secondary hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Language Switcher */}
          <div className="flex justify-center">
            <LanguageSwitcher />
          </div>

          {/* Copyright */}
          <p className="font-body text-text-secondary text-sm text-center">
            {t('landing.footer.text')}
          </p>
        </div>
      </Container>
    </footer>
  );
};

