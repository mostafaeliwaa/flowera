import { PainPoint, Step, Benefit } from '@/types';

export interface AdMindFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const AD_MIND_HERO = {
  headline: 'Stop Guessing Campaigns. Start Knowing.',
  subtext: 'The marketing intelligence platform that thinks. Automated analytics, AI recommendations, and RAG-powered insights—all in one intelligent flow.',
  ctaText: 'Start Free Trial',
  ctaHref: '#problem',
  loginHref: '/admind/login',
  loginText: 'Login',
};

export const AD_MIND_PROBLEM = {
  title: 'Marketing Campaign Management Is Broken',
  subtitle: 'You know the struggle:',
  painPoints: [
    {
      id: '1',
      emoji: '📊',
      title: 'Manual Data Analysis',
      description: 'Hours spent calculating KPIs and comparing campaigns manually',
    },
    {
      id: '2',
      emoji: '📈',
      title: 'Blind Optimizations',
      description: 'Making decisions without data-driven insights',
    },
    {
      id: '3',
      emoji: '💬',
      title: 'Scattered Data',
      description: 'Campaign data across multiple platforms (Google, Meta, LinkedIn)',
    },
  ],
  conclusion: 'What if your marketing campaigns could optimize themselves?',
};

export const AD_MIND_SOLUTION = {
  title: 'Introducing AD Mind',
  subtitle: 'Marketing Intelligence Automation',
  description:
    'We don\'t build generic analytics dashboards. We build AI-powered marketing intelligence that understands your campaigns, automates KPI calculations, provides smart recommendations, and answers questions in natural language.',
  features: [
    {
      id: '1',
      title: 'Automated KPI Calculation',
      description: 'Instant ROI, CTR, CPC, Conversion Rate analysis',
    },
    {
      id: '2',
      title: 'AI-Powered Recommendations',
      description: 'Smart suggestions for budget optimization and targeting',
    },
    {
      id: '3',
      title: 'Multi-Platform Integration',
      description: 'Connect Google Ads, Meta Ads, LinkedIn campaigns',
    },
  ],
};

export const AD_MIND_HOW_IT_WORKS = {
  title: 'From Chaos to Insights in 4 Steps',
  steps: [
    {
      id: '1',
      number: '01',
      title: 'Upload Campaign Data',
      description: 'CSV upload or connect APIs (Google, Meta, LinkedIn)',
      icon: '📥',
    },
    {
      id: '2',
      number: '02',
      title: 'Automatic Analysis',
      description: 'System calculates KPIs and detects anomalies instantly',
      icon: '📊',
    },
    {
      id: '3',
      number: '03',
      title: 'Get AI Recommendations',
      description: 'Receive optimization suggestions for better performance',
      icon: '🤖',
    },
    {
      id: '4',
      number: '04',
      title: 'Query with Chatbot',
      description: 'Ask questions in natural language about performance',
      icon: '💬',
    },
  ],
};

export const AD_MIND_FEATURES = {
  title: 'Everything You Need, Intelligently Connected',
  subtitle: 'Powerful modules that work together seamlessly',
  features: [
    {
      id: '1',
      title: 'Data Input Module',
      description: 'Upload CSV files, manual entry, or connect Google Ads, Meta Ads, and LinkedIn APIs for real-time sync',
      icon: '📥',
    },
    {
      id: '2',
      title: 'Analytics Dashboard',
      description: 'Interactive charts showing ROI, CTR, CPC, Conversion Rate, and performance trends',
      icon: '📊',
    },
    {
      id: '3',
      title: 'AI Recommendations',
      description: 'Intelligent suggestions for budget optimization, targeting improvements, and platform prioritization',
      icon: '🤖',
    },
    {
      id: '4',
      title: 'Report Generation',
      description: 'Generate comprehensive PDF/Excel reports with analytics, recommendations, and actionable insights',
      icon: '📄',
    },
    {
      id: '5',
      title: 'RAG Chatbot',
      description: 'Ask complex questions about campaign performance in natural language. Powered by RAG technology',
      icon: '💬',
    },
    {
      id: '6',
      title: 'Real-time Alerts',
      description: 'Automated notifications when performance drops or anomalies are detected in campaigns',
      icon: '⚡',
    },
  ] as AdMindFeature[],
};

export const AD_MIND_BENEFITS = {
  title: 'The Transformation',
  subtitle: 'What happens when intelligence meets marketing',
  benefits: [
    {
      id: '1',
      emoji: '⏰',
      title: 'Save Analysis Time',
      description: 'Automated calculations in seconds instead of hours of manual work',
    },
    {
      id: '2',
      emoji: '💰',
      title: 'Optimize Ad Spend',
      description: 'Data-driven budget recommendations maximize your ROI',
    },
    {
      id: '3',
      emoji: '📈',
      title: 'Better Performance',
      description: 'AI insights lead to measurably better campaign results',
    },
  ],
};

export const AD_MIND_CTA = {
  title: 'Ready to Transform Your Marketing Intelligence?',
  subtitle: 'Join businesses that have automated their campaign analytics',
  primaryCta: 'Start Free Trial',
  primaryHref: '#',
  secondaryCta: 'Login',
  secondaryHref: '/admind/login',
  loginHref: '/admind/login',
};
