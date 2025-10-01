'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

export type ProfileMenuItem = {
  label: string
  description?: string
  href?: string
  onSelect?: () => void
  icon?: React.ComponentType<{ size?: number; className?: string }>
}

type ProfileMenuProps = {
  name: string
  email: string
  avatarLabel?: string
  statusLabel?: string
  menuItems: ProfileMenuItem[]
  isMinimized?: boolean
}

export function ProfileMenu({
  name,
  email,
  avatarLabel,
  statusLabel = 'Available',
  menuItems,
  isMinimized = false,
}: ProfileMenuProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!open) return

    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current) return
      if (!containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEsc)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEsc)
    }
  }, [open])

  const initials = avatarLabel ??
    name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase()

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`flex w-full items-center rounded-2xl border border-white/10 bg-white/5 py-3 text-left transition hover:border-white/20 hover:bg-white/10 min-h-[64px] ${
          isMinimized ? 'justify-center px-2' : 'justify-between px-4'
        }`}
        title={isMinimized ? name : undefined}
      >
        <div className={`flex items-center flex-1 ${isMinimized ? 'justify-center' : 'gap-3'}`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-sm font-semibold text-violet-200 flex-shrink-0">
            {initials}
          </span>
          <span className={`transition-all duration-300 ${
            isMinimized ? 'opacity-0 max-w-0 overflow-hidden' : 'opacity-100 delay-150 max-w-none'
          }`}>
            <span className="block text-sm font-medium text-white whitespace-nowrap">{name}</span>
            <span className="block text-xs text-neutral-400 whitespace-nowrap">{email}</span>
          </span>
        </div>
        <svg
          className={`h-4 w-4 text-neutral-400 transition-all duration-300 flex-shrink-0 ${
            open ? 'rotate-180' : ''
          } ${isMinimized ? 'opacity-0 max-w-0 overflow-hidden' : 'opacity-100 delay-150'}`}
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 7.5L10 12.5L15 7.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className={`mt-2 px-1 text-xs font-medium text-neutral-500 transition-all duration-300 ${
        isMinimized ? 'opacity-0 max-h-0 overflow-hidden' : 'opacity-100 delay-150 max-h-4'
      }`}>
        {statusLabel}
      </div>

      {open ? (
        <div className="absolute bottom-full left-0 right-0 z-50 mb-3 rounded-2xl border border-white/10 bg-neutral-900/95 p-3 shadow-2xl shadow-black/80 backdrop-blur-xl">
          {/* Arrow pointing down */}
          <div className="absolute -bottom-2 left-6 h-4 w-4 rotate-45 border-b border-r border-white/10 bg-neutral-900/95"></div>
          
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const content = (
                <div className="flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-white/10">
                  {Icon && <Icon size={16} className="text-neutral-400" />}
                  <span className="text-sm font-medium text-white">{item.label}</span>
                </div>
              )

              if (item.href) {
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="block"
                      onClick={() => setOpen(false)}
                    >
                      {content}
                    </Link>
                  </li>
                )
              }

              return (
                <li key={item.label}>
                  <button
                    type="button"
                    className="block w-full text-left"
                    onClick={() => {
                      if (item.onSelect) item.onSelect()
                      setOpen(false)
                    }}
                  >
                    {content}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
