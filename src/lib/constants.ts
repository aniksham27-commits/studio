import type { LucideIcon } from 'lucide-react';
import {
  Apple,
  Bot,
  Calculator,
  Dumbbell,
  LayoutDashboard,
  Target,
} from 'lucide-react';

export const APP_NAME = 'Wellspring';

export type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const NAV_LINKS: NavLink[] = [
  {
    href: '/',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/workout-planner',
    label: 'AI Planner',
    icon: Bot,
  },
  {
    href: '/calorie-tracker',
    label: 'Calorie Tracker',
    icon: Apple,
  },
  {
    href: '/exercise-library',
    label: 'Exercises',
    icon: Dumbbell,
  },
  {
    href: '/goals',
    label: 'Goals',
    icon: Target,
  },
  {
    href: '/bmi-calculator',
    label: 'BMI Calculator',
    icon: Calculator,
  },
];
