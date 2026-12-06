import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
}) => {
  return (
    <div
      className={cn(
        'bg-white rounded-2xl shadow-sm border border-border p-6',
        hover && 'transition-all duration-300 hover:shadow-md hover:-translate-y-1',
        className
      )}
    >
      {children}
    </div>
  );
};

