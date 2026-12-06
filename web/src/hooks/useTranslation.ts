'use client';

import React from 'react';
import { useLocale } from '@/contexts/LocaleContext';
import { en } from '@/locales/en';
import { ar } from '@/locales/ar';

type TranslationKey = keyof typeof en;

type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`;
}[keyof ObjectType & (string | number)];

type TranslationPath = NestedKeyOf<typeof en>;

export function useTranslation() {
  const { locale } = useLocale();
  const translations = locale === 'ar' ? ar : en;

  const t = React.useCallback((path: TranslationPath, params?: Record<string, string>): string => {
    const keys = path.split('.');
    let value: any = translations;

    for (const key of keys) {
      value = value?.[key];
      if (value === undefined) {
        console.warn(`Translation missing for key: ${path}`);
        return path;
      }
    }

    if (typeof value !== 'string') {
      return path;
    }

    // Replace parameters in the string
    if (params) {
      return value.replace(/\{(\w+)\}/g, (match, key) => {
        return params[key] || match;
      });
    }

    return value;
  }, [translations]);

  return { t, locale };
}

