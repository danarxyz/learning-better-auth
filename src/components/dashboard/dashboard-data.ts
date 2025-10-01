import type { NavigationSection, StatCard, Initiative, ActivityEvent, Member, User } from './dashboard-types'
import type { ProfileMenuItem } from '@/components/profile-menu'

export const navigation: NavigationSection[] = [
  {
    heading: 'Overview',
    items: [
      {
        label: 'Pulse',
        description: 'Realtime snapshot of your auth health',
        active: true,
      },
      {
        label: 'Sessions',
        description: 'Monitor active sessions & device usage',
      },
      {
        label: 'Conversion',
        description: 'Track signup funnel and drop-off',
      },
    ],
  },
  {
    heading: 'Management',
    items: [
      {
        label: 'Users',
        description: 'Manage people and access roles',
      },
      {
        label: 'Providers',
        description: 'Configure OAuth & credential flows',
      },
      {
        label: 'Policies',
        description: 'Security rules and compliance checks',
      },
    ],
  },
  {
    heading: 'Resources',
    items: [
      {
        label: 'Audit logs',
        description: 'Full timeline of critical events',
      },
      {
        label: 'API keys',
        description: 'Rotate keys & webhooks securely',
      },
    ],
  },
]

export const statsCards: StatCard[] = [
  {
    label: 'Active users',
    value: '12,842',
    trendLabel: '+4.2% vs last week',
    trendVariant: 'positive' as const,
  },
  {
    label: 'Sessions today',
    value: '3,109',
    trendLabel: '-1.8% vs yesterday',
    trendVariant: 'negative' as const,
  },
  {
    label: 'Conversion rate',
    value: '42.6%',
    trendLabel: '+6.3% MoM',
    trendVariant: 'positive' as const,
  },
  {
    label: 'API latency (p95)',
    value: '184 ms',
    trendLabel: 'Healthy',
    trendVariant: 'neutral' as const,
  },
]

export const initiatives: Initiative[] = [
  {
    title: 'Passwordless rollout',
    description: 'Ship passkey onboarding for early adopters',
    status: 'In QA',
    eta: 'Due in 5 days',
  },
  {
    title: 'SOC2 audit',
    description: 'Review access controls and update policies',
    status: 'Review',
    eta: 'Happening this week',
  },
  {
    title: 'Billing sync',
    description: 'Align Stripe metadata with Better Auth accounts',
    status: 'Blocked',
    eta: 'Needs product input',
  },
]

export const activityFeed: ActivityEvent[] = [
  {
    actor: 'Zahra Alvi',
    action: 'created a new automation rule',
    time: '12 minutes ago',
  },
  {
    actor: 'Lucas Martins',
    action: 'revoked GitHub OAuth for 3 users',
    time: '29 minutes ago',
  },
  {
    actor: 'System',
    action: 'detected elevated login errors in APAC region',
    time: '1 hour ago',
  },
  {
    actor: 'Maya Rinaldi',
    action: 'exported audit logs for Q3',
    time: '3 hours ago',
  },
]

export const newMembers: Member[] = [
  {
    name: 'Bernard Hadi',
    email: 'bernard@acmecorp.dev',
    role: 'Staff engineer',
    since: 'Joined 2 hours ago',
  },
  {
    name: 'Aurelia Zhang',
    email: 'aurelia@acmecorp.dev',
    role: 'Product lead',
    since: 'Invited yesterday',
  },
  {
    name: 'Chloe Ananda',
    email: 'chloe@acmecorp.dev',
    role: 'Security analyst',
    since: 'Joined 3 days ago',
  },
]

export const mockUser: User = {
  name: 'Nadia Pratama',
  email: 'nadia.pratama@example.com',
}

export const profileMenuItems: ProfileMenuItem[] = [
  {
    label: 'Help center',
    description: 'Guides, tutorials, and API references',
    href: '#help',
  },
  {
    label: 'Workspace settings',
    description: 'Branding, domains, and security policies',
    href: '#settings',
  },
  {
    label: 'Billing',
    description: 'Plans, invoices, and usage alerts',
    href: '#billing',
  },
  {
    label: 'Sign out',
    description: 'You will return to the login screen',
    onSelect: () => console.info('Sign out action goes here'),
  },
]

export const mobileNavigation = navigation.flatMap((section) =>
  section.items.map((item) => ({
    section: section.heading,
    ...item,
  })),
)