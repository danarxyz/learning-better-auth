'use client'

import { ProfileMenu } from '@/components/profile-menu'
import type { ProfileMenuItem } from '@/components/profile-menu'

const profileMenuItems: ProfileMenuItem[] = [
  {
    label: 'View Profile',
    description: 'See your account details',
    href: '#profile',
  },
  {
    label: 'Account Settings',
    description: 'Manage your preferences', 
    href: '#settings',
  },
  {
    label: 'Help & Support',
    description: 'Get help when you need it',
    href: '#help',
  },
  {
    label: 'Sign out',
    description: 'Log out of your account',
    onSelect: () => console.info('Sign out action'),
  },
]

type ProfileMenuWrapperProps = {
  name: string
  email: string
  avatarLabel?: string
  statusLabel?: string
}

export function ProfileMenuWrapper({ 
  name, 
  email, 
  avatarLabel, 
  statusLabel 
}: ProfileMenuWrapperProps) {
  return (
    <ProfileMenu
      name={name}
      email={email}
      avatarLabel={avatarLabel}
      statusLabel={statusLabel}
      menuItems={profileMenuItems}
    />
  )
}