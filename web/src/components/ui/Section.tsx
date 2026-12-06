import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: 'white' | 'gray';
}

export const Section: React.FC<SectionProps> = ({
  children,
  className,
  id,
  background = 'white',
}) => {
  const bgStyles = {
    white: 'bg-white',
    gray: 'bg-card',
  };

  return (
    <section
      id={id}
      className={cn('py-20', bgStyles[background], className)}
    >
      {children}
    </section>
  );
};

