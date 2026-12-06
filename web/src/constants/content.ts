import { Service, TeamMember, FooterLink } from '@/types';

export const HERO_CONTENT = {
  headline: 'The Future of Work is Intelligent',
  subtext: 'Stop fighting with generic tools. Start flowing with AI that actually understands your business.',
  ctaText: 'Begin Your Journey',
  ctaHref: '#problem',
};

export const PROBLEM_CONTENT = {
  title: "You've Tried Automation Before...",
  subtitle: 'And it felt like this:',
  painPoints: [
    {
      id: '1',
      emoji: '⚙️',
      title: 'Too Generic',
      description: "One-size-fits-all solutions that don't understand your industry",
    },
    {
      id: '2',
      emoji: '🔧',
      title: 'Too Complex',
      description: 'Endless configuration and setup that drains your time',
    },
    {
      id: '3',
      emoji: '🤔',
      title: 'Too Dumb',
      description: 'Simple if-then workflows without real intelligence',
    },
  ],
  conclusion: 'What if automation could actually think?',
};

export const SOLUTION_CONTENT = {
  title: 'Introducing Flow Era',
  subtitle: 'Domain-Specific Intelligence',
  description:
    "We don't build generic workflow tools. We build AI assistants that deeply understand specific domains—starting with marketing analytics.",
  features: [
    {
      id: '1',
      title: 'Domain Expert',
      description: 'Trained on industry-specific knowledge',
    },
    {
      id: '2',
      title: 'Actually Intelligent',
      description: 'Powered by advanced AI, not simple rules',
    },
    {
      id: '3',
      title: 'Ready to Use',
      description: 'No complex setup or configuration needed',
    },
  ],
};

export const HOW_IT_WORKS = {
  title: 'Your Journey to Intelligent Automation',
  steps: [
    {
      id: '1',
      number: '01',
      title: 'Choose Your Domain',
      description: 'Start with AD Mind for marketing analytics, or explore our upcoming domains.',
      icon: '🎯',
    },
    {
      id: '2',
      number: '02',
      title: 'Connect Your Data',
      description: 'Simple integration with your existing tools and platforms.',
      icon: '🔗',
    },
    {
      id: '3',
      number: '03',
      title: 'Let AI Work',
      description: 'Our intelligent agents analyze, optimize, and provide actionable insights.',
      icon: '🤖',
    },
    {
      id: '4',
      number: '04',
      title: 'Flow Faster',
      description: 'Focus on strategy while automation handles the rest.',
      icon: '⚡',
    },
  ],
};

export const BENEFITS_CONTENT = {
  title: 'The Transformation',
  subtitle: 'What happens when intelligence meets automation',
  benefits: [
    {
      id: '1',
      emoji: '📊',
      title: 'Deeper Insights',
      description: 'AI that actually understands your marketing data and provides actionable recommendations.',
    },
    {
      id: '2',
      emoji: '⏰',
      title: 'Time Freedom',
      description: 'Reclaim hours every week. Spend time on strategy, not spreadsheets.',
    },
    {
      id: '3',
      emoji: '📈',
      title: 'Better Results',
      description: 'Data-driven decisions powered by AI lead to measurably better campaign performance.',
    },
  ],
};

export const SERVICES: Service[] = [
  {
    id: 'ad-mind',
    name: 'AD Mind',
    description: 'Marketing Analysis Assistant that helps you analyze campaigns and generate insights for better performance.',
    icon: '📊',
    status: 'active',
    href: '/admind',
  },
  {
    id: 'supply-mind',
    name: 'Supply Mind',
    description: 'Intelligent Supply Chain Management with OCR invoicing, automated inventory, WhatsApp orders, and AI-powered insights.',
    icon: '📦',
    status: 'active',
    href: '/supplymind',
  },
  {
    id: 'hr-flow',
    name: 'HR Flow',
    description: 'Smart HR Automation for streamlined employee management and workflow optimization.',
    icon: '👥',
    status: 'coming-soon',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Omnia Ezzat',
    role: 'AI Research Lead',
  },
  {
    id: '2',
    name: 'Menna Haleem',
    role: 'Machine Learning Engineer',
    avatar: '/team/menna.jpg',
  },
  {
    id: '3',
    name: 'Mostafa Eliwa',
    role: 'Data Scientist',
    avatar: '/team/mostafa.jpg',
  },
  {
    id: '4',
    name: 'Abdullah Said',
    role: 'AI Model Developer',
  },
  {
    id: '5',
    name: 'Ahmed Khaled',
    role: 'Deep Learning Engineer',
    avatar: '/team/ahmed.jpg',
  },
  {
    id: '6',
    name: 'Marwan Emam',
    role: 'NLP Engineer',
  },
  {
    id: '7',
    name: 'Mariam Mohamed',
    role: 'AI Engineer',
  },
  {
    id: '8',
    name: 'Saif Nasser',
    role: 'Full-Stack Developer',
    avatar: '/team/saif.jpg',
  },
];

export const FOOTER_LINKS: FooterLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
];

export const FOOTER_TEXT = 'Flow Era — Flow Beyond Limits.';

