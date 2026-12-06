import { PainPoint, Step, Benefit } from '@/types';

export interface SupplyMindFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const SUPPLY_MIND_HERO = {
  headline: 'Stop Chasing Invoices. Start Flowing.',
  subtext: 'The supply chain management platform that thinks. OCR invoicing, automated inventory, WhatsApp orders, and AI insights—all in one intelligent flow.',
  ctaText: 'Start Free Trial',
  ctaHref: '#problem',
  loginHref: '/supplymind/login',
  loginText: 'Login',
};

export const SUPPLY_MIND_PROBLEM = {
  title: 'Supply Chain Management Is Broken',
  subtitle: 'You know the struggle:',
  painPoints: [
    {
      id: '1',
      emoji: '📄',
      title: 'Manual Invoice Entry',
      description: 'Hours spent typing data from PDFs and receipts into spreadsheets',
    },
    {
      id: '2',
      emoji: '📊',
      title: 'Inventory Blind Spots',
      description: 'Never knowing what you have, what you need, or when to reorder',
    },
    {
      id: '3',
      emoji: '💬',
      title: 'Order Chaos',
      description: 'Orders scattered across WhatsApp, email, and phone calls—hard to track and fulfill',
    },
  ],
  conclusion: 'What if your supply chain could manage itself?',
};

export const SUPPLY_MIND_SOLUTION = {
  title: 'Introducing Supply Mind',
  subtitle: 'Intelligent Supply Chain Automation',
  description:
    'We don\'t build generic inventory systems. We build AI-powered supply chain intelligence that understands your business, automates invoicing, tracks inventory in real-time, and processes orders from anywhere—even WhatsApp.',
  features: [
    {
      id: '1',
      title: 'OCR Invoice Processing',
      description: 'Upload invoices, get instant data extraction with AI-powered OCR',
    },
    {
      id: '2',
      title: 'Smart Inventory Tracking',
      description: 'Automated stock monitoring with low-stock alerts and reorder suggestions',
    },
    {
      id: '3',
      title: 'WhatsApp Order Integration',
      description: 'Process orders directly from WhatsApp messages using AI parsing',
    },
  ],
};

export const SUPPLY_MIND_HOW_IT_WORKS = {
  title: 'From Chaos to Flow in 4 Steps',
  steps: [
    {
      id: '1',
      number: '01',
      title: 'Upload Invoices',
      description: 'Simply upload PDF or image invoices. Our OCR extracts all data automatically.',
      icon: '📥',
    },
    {
      id: '2',
      number: '02',
      title: 'Auto-Update Inventory',
      description: 'Invoices automatically update your stock levels. See everything in real-time.',
      icon: '📦',
    },
    {
      id: '3',
      number: '03',
      title: 'Process Orders',
      description: 'Connect WhatsApp or use the dashboard. AI parses orders and assigns to branches.',
      icon: '📱',
    },
    {
      id: '4',
      number: '04',
      title: 'Automate Reordering',
      description: 'AI generates purchase orders, groups by supplier, and sends automatically.',
      icon: '🤖',
    },
  ],
};

export const SUPPLY_MIND_FEATURES = {
  title: 'Everything You Need, Intelligently Connected',
  subtitle: 'Powerful modules that work together seamlessly',
  features: [
    {
      id: '1',
      title: 'Invoice Module',
      description: 'OCR extraction, data validation, and automatic inventory updates',
      icon: '📥',
    },
    {
      id: '2',
      title: 'Inventory Module',
      description: 'Real-time stock tracking, low-stock alerts, and supplier linking',
      icon: '📦',
    },
    {
      id: '3',
      title: 'Orders Module',
      description: 'WhatsApp integration, AI parsing, branch assignment, and confirmation',
      icon: '📱',
    },
    {
      id: '4',
      title: 'Reorder Automation',
      description: 'Weekly purchase orders, supplier grouping, and auto-sending',
      icon: '🔄',
    },
    {
      id: '5',
      title: 'Reports & Analytics',
      description: 'KPIs, profit tracking, stock value, top items, and exportable reports',
      icon: '📊',
    },
    {
      id: '6',
      title: 'AI Chatbot',
      description: 'Ask questions about inventory, orders, or reports. Get instant insights.',
      icon: '🤖',
    },
  ] as SupplyMindFeature[],
};

export const SUPPLY_MIND_BENEFITS = {
  title: 'The Transformation',
  subtitle: 'What happens when intelligence meets supply chains',
  benefits: [
    {
      id: '1',
      emoji: '⏰',
      title: 'Save Hours Daily',
      description: 'No more manual data entry. OCR processes invoices in seconds, not hours.',
    },
    {
      id: '2',
      emoji: '💰',
      title: 'Never Run Out',
      description: 'Automated reorder suggestions prevent stockouts and lost sales.',
    },
    {
      id: '3',
      emoji: '📈',
      title: 'Make Better Decisions',
      description: 'Real-time analytics show profit margins, top items, and trends instantly.',
    },
  ],
};

export const SUPPLY_MIND_CTA = {
  title: 'Ready to Transform Your Supply Chain?',
  subtitle: 'Join businesses that have automated their inventory management',
  primaryCta: 'Start Free Trial',
  primaryHref: '#',
  secondaryCta: 'Login',
  secondaryHref: '/supplymind/login',
  loginHref: '/supplymind/login',
};

