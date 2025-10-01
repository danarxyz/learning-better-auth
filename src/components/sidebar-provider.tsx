'use client'

import { useState } from 'react'
import { Menu } from 'lucide-react'
import { Sidebar } from '@/components/sidebar'

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true) // Default open on desktop

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  return (
    <>
      {/* Mobile Menu Button - only show when sidebar is closed on mobile */}
      {!sidebarOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed left-4 top-4 z-50 rounded-lg bg-neutral-900 p-2 text-white shadow-lg lg:hidden"
        >
          <Menu size={24} />
        </button>
      )}

      <div className="flex min-h-screen">
        <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-80' : 'lg:ml-20'}`}>
          {children}
        </main>
      </div>
    </>
  )
}