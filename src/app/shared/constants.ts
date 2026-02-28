import type { NavItem, ServiceCard } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'About iRIMS', href: '#about' },
  { label: 'Regulatory Services', href: '#services' },
  { label: 'Industry Portal', href: '#industry' },
  { label: 'Track Application', href: '#track' },
  { label: 'Resources', href: '#resources' },
  { label: 'Helpdesk', href: '#help' },
];

export const REGULATORY_SERVICES: ServiceCard[] = [
  {
    title: 'Product Registration & Market Authorization',
    description: 'Full lifecycle management for pharmaceutical, food, and cosmetic product registration.',
    icon: 'globe',
  },
  {
    title: 'Risk-Based Dossier Submission',
    description: 'Advanced eCTD compliant submission system for therapeutic product evaluation.',
    icon: 'fileText',
  },
  {
    title: 'Facility Licensing',
    description: 'End-to-end licensing for manufacturing sites, importers, and distributors.',
    icon: 'key',
  },
  {
    title: 'Post-Market Surveillance',
    description: 'Monitoring product quality and safety signals after market entry.',
    icon: 'activity',
  },
  {
    title: 'TIN Verification Integration',
    description: 'Automated tax identification verification with national revenue services.',
    icon: 'search',
  },
  {
    title: 'Remote Verification Module',
    description: 'Next-gen virtual tools for international and domestic regulatory audits.',
    icon: 'clipboardCheck',
  },
];