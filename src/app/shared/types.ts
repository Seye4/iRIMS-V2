export type NavItem = {
  label: string;
  href: string;
};

export type ServiceIcon =
  | 'globe'
  | 'fileText'
  | 'key'
  | 'activity'
  | 'search'
  | 'clipboardCheck';

export type ServiceCard = {
  title: string;
  description: string;
  icon: ServiceIcon;
};