import React from 'react';
import { 
  Hero, 
  Problem, 
  Solution, 
  HowItWorks, 
  Benefits, 
  FinalCTA, 
  Footer 
} from '@/components/sections';
import { SupplyMindFeatures } from '@/components/sections/SupplyMindFeatures';
import {
  SUPPLY_MIND_HERO,
  SUPPLY_MIND_PROBLEM,
  SUPPLY_MIND_SOLUTION,
  SUPPLY_MIND_HOW_IT_WORKS,
  SUPPLY_MIND_BENEFITS,
  SUPPLY_MIND_CTA,
} from '@/constants/supplyMindContent';

export default function SupplyMindPage() {
  return (
    <main className="min-h-screen">
      {/* The Supply Mind Story Flow */}
      <Hero content={SUPPLY_MIND_HERO} emojis={['📦', '🤖', '⚡']} />           {/* 1. The Hook */}
      <Problem content={SUPPLY_MIND_PROBLEM} />        {/* 2. The Pain */}
      <Solution content={SUPPLY_MIND_SOLUTION} />       {/* 3. The Revelation */}
      <SupplyMindFeatures />       {/* 4. The Modules */}
      <HowItWorks content={SUPPLY_MIND_HOW_IT_WORKS} />     {/* 5. The Journey */}
      <Benefits content={SUPPLY_MIND_BENEFITS} />       {/* 6. The Transformation */}
      <FinalCTA content={SUPPLY_MIND_CTA} />       {/* 7. The Invitation */}
      <Footer />         {/* 8. The Foundation */}
    </main>
  );
}


