import React from 'react';
import { Footer } from '@/components/sections';
import { AdMindFeatures } from '@/components/sections/AdMindFeatures';
import {
  AdMindHero,
  AdMindProblem,
  AdMindSolution,
  AdMindHowItWorks,
  AdMindBenefits,
  AdMindCTA,
} from '@/components/sections/admind';

export default function AdMindPage() {
  return (
    <main className="min-h-screen">
      {/* The AD Mind Story Flow */}
      <AdMindHero />           {/* 1. The Hook - Marketing Intelligence */}
      <AdMindProblem />        {/* 2. The Pain - Campaign Chaos */}
      <AdMindSolution />       {/* 3. The Revelation - AI-Powered Solution */}
      <AdMindFeatures />       {/* 4. The Modules - Core Features */}
      <AdMindHowItWorks />     {/* 5. The Journey - Simple Process */}
      <AdMindBenefits />       {/* 6. The Transformation - ROI Impact */}
      <AdMindCTA />            {/* 7. The Invitation - Start Today */}
      <Footer />               {/* 8. The Foundation */}
    </main>
  );
}
