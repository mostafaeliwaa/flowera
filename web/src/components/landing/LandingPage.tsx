'use client';

import React from 'react';
import { LandingNav } from './LandingNav';
import { LandingHero } from './LandingHero';
import { LandingStats } from './LandingStats';
import { LandingServices } from './LandingServices';
import { LandingFeatures } from './LandingFeatures';
import { LandingFooter } from './LandingFooter';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#fcfdfe] text-gray-900 font-body overflow-x-hidden">
      <LandingNav />
      <LandingHero />
      <LandingStats />
      <LandingServices />
      <LandingFeatures />
      <LandingFooter />
    </div>
  );
};
