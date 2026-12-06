export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  status: 'active' | 'coming-soon';
  href?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface PainPoint {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
}

export interface Step {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface Benefit {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

