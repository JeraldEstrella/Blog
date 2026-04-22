import { Home, TrendingUp, Star, Info, User } from 'lucide-react';

export interface NavLink {
  path: string;
  label: string;
  icon?: any;
  requireAuth?: boolean;
}

export const navigationLinks: NavLink[] = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/posts?sort=trending', label: 'Trending', icon: TrendingUp },
  { path: '/posts?sort=popular', label: 'Most Popular', icon: Star },
  { path: '/upload', label: 'Upload' },
  { path: '/profile/Jerald', label: 'Profile', icon: User, requireAuth: true },
];
