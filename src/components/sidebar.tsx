'use client'

import { useState } from 'react'
import { ProfileMenuWrapper } from '@/components/profile-menu-wrapper'
import { LayoutDashboard, User, Settings, X, ChevronLeft, Menu } from 'lucide-react'
import { useSession } from '@/lib/auth-client'

// Simplified navigation for auth focus
const navigation = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    active: true,
  },
  {
    label: 'Profile',
    icon: User,
    active: false,
  },
  {
    label: 'Settings',
    icon: Settings,
    active: false,
  },
]

type SidebarProps = {
  isOpen: boolean
  onToggle: () => void
}

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const { data: session, isPending } = useSession()
  
  // Default user data while loading or if no session
  const user = {
    name: session?.user?.name || 'User',
    email: session?.user?.email || 'user@example.com',
  }

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 z-40 h-screen transform border-r border-white/20 bg-neutral-950 transition-all duration-300 ease-in-out ${
        isOpen 
          ? 'w-80 px-6 py-8 translate-x-0' 
          : 'w-20 px-3 py-8 max-lg:-translate-x-full lg:translate-x-0'
      }`}>
        <div className="flex h-full flex-col">
          {/* App Header */}
          <div className="mb-8">
            <div className={`flex items-center min-h-[40px] ${isOpen ? 'justify-between' : 'justify-center w-full'}`}>
              {isOpen ? (
                <>
                  <div className="flex items-center gap-3 flex-1">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-500/10 text-lg font-semibold text-violet-300 flex-shrink-0">
                      BA
                    </div>
                    <div className={`transition-all duration-300 opacity-100 delay-150 max-w-none`}>
                      <p className="text-base font-semibold text-white whitespace-nowrap">Belajar Auth</p>
                      <p className="text-xs text-neutral-400 whitespace-nowrap">Authentication Practice</p>
                    </div>
                  </div>
                </>
              ) : (
                <button
                  onClick={onToggle}
                  className="group flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-500/10 text-lg font-semibold text-violet-300 hover:bg-violet-500/20 transition-all duration-200"
                  title="Open sidebar"
                >
                  <span className="group-hover:opacity-0 transition-opacity duration-200">BA</span>
                  <Menu 
                    size={20} 
                    className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-violet-300" 
                  />
                </button>
              )}
              
              {/* Close button for mobile, minimize for desktop - only show when open */}
              {isOpen && (
                <button
                  onClick={onToggle}
                  className="rounded-lg p-2 text-neutral-400 hover:bg-white/5 hover:text-white flex-shrink-0 w-9 h-9 flex items-center justify-center"
                >
                  <X size={20} className="lg:hidden" />
                  <ChevronLeft size={20} className="hidden lg:block" />
                </button>
              )}
            </div>
          </div>

          {/* Simple Navigation */}
          <nav className="flex-1 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.label}
                  type="button"
                  className={`flex w-full items-center rounded-xl py-3 text-left transition min-h-[48px] ${
                    item.active
                      ? 'bg-white/10 text-white'
                      : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                  } ${isOpen ? 'px-4 gap-3' : 'px-2 justify-center'}`}
                  title={!isOpen ? item.label : undefined}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  <span className={`text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    isOpen ? 'opacity-100 delay-150 max-w-none' : 'opacity-0 max-w-0 overflow-hidden'
                  }`}>
                    {item.label}
                  </span>
                </button>
              )
            })}
          </nav>

          {/* Profile Section */}
          <div className="mt-auto">
            {isPending ? (
              <div className={`flex items-center ${isOpen ? 'gap-3 px-4' : 'justify-center px-2'} py-3`}>
                <div className="h-10 w-10 animate-pulse rounded-full bg-neutral-800 flex-shrink-0" />
                {isOpen && (
                  <div className="space-y-1">
                    <div className="h-4 w-24 animate-pulse bg-neutral-800 rounded" />
                    <div className="h-3 w-32 animate-pulse bg-neutral-800 rounded" />
                  </div>
                )}
              </div>
            ) : (
              <ProfileMenuWrapper
                name={user.name}
                email={user.email}
                avatarLabel={user.name.charAt(0).toUpperCase()}
                statusLabel="Online"
                isMinimized={!isOpen}
              />
            )}
          </div>
        </div>
      </aside>
    </>
  )
}