import type { Metadata } from 'next';
import { LandingPage } from '@/components/landing/LandingPage';

export const metadata: Metadata = {
  title: 'Flowera — AI Automation Agency',
  description:
    'Flowera builds AI-powered automation for modern businesses. Marketing Intelligence and Inventory Intelligence, working together.',
};

export default function Home() {
  return <LandingPage />;
}
