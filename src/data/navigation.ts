import {
  Home, MessageSquare, Newspaper, Calendar,
  ClipboardCheck, Bot, type LucideIcon,
} from 'lucide-react'

export interface NavLink {
  to: string
  label: string
  icon: LucideIcon
  description: string
  preview: string
  color: string
  iconBg: string
}

export const navLinks: NavLink[] = [
  {
    to: '/',
    label: 'Home',
    icon: Home,
    description: 'Your wellness hub',
    preview: 'Landing page with wellness score, quick actions, and community highlights.',
    color: 'text-brand',
    iconBg: 'bg-brand-light',
  },
  {
    to: '/community',
    label: 'Forum',
    icon: MessageSquare,
    description: 'Community discussions',
    preview: 'Share stories, join groups, and connect with students, fitness & wellness communities.',
    color: 'text-blue-700',
    iconBg: 'bg-blue-50',
  },
  {
    to: '/news',
    label: 'News',
    icon: Newspaper,
    description: 'Stories & spotlights',
    preview: 'Deep dives into YeneHealth and Ethiopian wellness startups with CEO profiles.',
    color: 'text-amber-700',
    iconBg: 'bg-amber-50',
  },
  {
    to: '/events',
    label: 'Events',
    icon: Calendar,
    description: 'Expert talks & workshops',
    preview: 'RSVP to virtual expert talks, workshops, and support group sessions.',
    color: 'text-violet-700',
    iconBg: 'bg-violet-50',
  },
  {
    to: '/check-in',
    label: 'Check-In',
    icon: ClipboardCheck,
    description: 'Daily wellness tracker',
    preview: 'Log your mood, energy, sleep, and reflections with a daily check-in.',
    color: 'text-brand',
    iconBg: 'bg-emerald-50',
  },
  {
    to: '/ai-assistant',
    label: 'AI Assistant',
    icon: Bot,
    description: 'Your wellness guide',
    preview: 'Chat with Abay AI for mental wellness, nutrition, and lifestyle guidance.',
    color: 'text-teal-700',
    iconBg: 'bg-teal-50',
  },
]

export function isNavActive(pathname: string, to: string): boolean {
  if (to === '/news') return pathname.startsWith('/news')
  if (to === '/') return pathname === '/'
  return pathname === to
}
