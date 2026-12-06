'use client';

import React from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { Locale, localeNames } from '@/lib/i18n';
import { motion } from 'framer-motion';

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  const toggleLocale = () => {
    setLocale(locale === 'en' ? 'ar' : 'en');
  };

  return (
    <button
      onClick={toggleLocale}
      className="px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors text-sm font-medium"
      aria-label="Switch language"
    >
      {localeNames[locale]}
    </button>
  );
}

