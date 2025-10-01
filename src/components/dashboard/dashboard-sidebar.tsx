import { ProfileMenuWrapper } from '@/components/profile-menu-wrapper'

// Simplified navigation for auth focus
const navigation = [
  {
    label: 'Dashboard',
    active: true,
  },
  {
    label: 'Profile',
    active: false,
  },
  {
    label: 'Settings',
    active: false,
  },
]

export function AppSidebar() {
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
  }

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-80 border-r border-white/5 bg-neutral-950 px-6 py-8 lg:block hidden">
      <div className="flex h-full flex-col">
        {/* App Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-500/10 text-lg font-semibold text-violet-300">
              BA
            </div>
            <div>
              <p className="text-base font-semibold text-white">Belajar Auth</p>
              <p className="text-xs text-neutral-400">Authentication Practice</p>
            </div>
          </div>
        </div>

        {/* Simple Navigation */}
        <nav className="flex-1 space-y-2">
          {navigation.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`w-full rounded-xl px-4 py-3 text-left transition ${
                item.active
                  ? 'bg-white/10 text-white'
                  : 'text-neutral-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Profile Section */}
        <div className="mt-auto">
          <ProfileMenuWrapper
            name={user.name}
            email={user.email}
            avatarLabel="JD"
            statusLabel="Online"
          />
        </div>
      </div>
    </aside>
  )
}
