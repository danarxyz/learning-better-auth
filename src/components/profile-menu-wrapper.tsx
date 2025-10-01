'use client'

import { ProfileMenu } from './profile-menu'
import type { ProfileMenuItem } from './profile-menu'
import { User, Settings, HelpCircle, LogOut } from 'lucide-react'
import { signOut } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'

type ProfileMenuWrapperProps = {
  name: string
  email: string
  avatarLabel?: string
  statusLabel?: string
  isMinimized?: boolean
}

export function ProfileMenuWrapper({ 
  name, 
  email, 
  avatarLabel, 
  statusLabel,
  isMinimized = false
}: ProfileMenuWrapperProps) {
  const router = useRouter()

  const handleSignOut = async () => {
    try {
      await signOut()
      router.push('/login')
      router.refresh()
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }

  const profileMenuItems: ProfileMenuItem[] = [
    {
      label: 'View Profile',
      href: '#profile',
      icon: User,
    },
    {
      label: 'Account Settings',
      href: '#settings',
      icon: Settings,
    },
    {
      label: 'Help & Support',
      href: '#help',
      icon: HelpCircle,
    },
    {
      label: 'Sign out',
      onSelect: handleSignOut,
      icon: LogOut,
    },
  ]

  return (
    <ProfileMenu
      name={name}
      email={email}
      avatarLabel={avatarLabel}
      statusLabel={statusLabel}
      menuItems={profileMenuItems}
      isMinimized={isMinimized}
    />
  )
}