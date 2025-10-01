import { ProfileMenu } from '@/components/profile-menu'
import { DashboardUser, MobileNavigationItem, ProfileMenuItem } from './types'

type DashboardHeaderProps = {
  user: DashboardUser
  menuItems: ProfileMenuItem[]
  mobileNavigation: MobileNavigationItem[]
}

export function DashboardHeader({ user, menuItems, mobileNavigation }: DashboardHeaderProps) {
  return (
    <div className="border-b border-white/5 bg-neutral-950/60 px-6 py-6 backdrop-blur lg:px-10 lg:py-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-wide text-violet-300">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold lg:text-4xl">Authentication pulse</h1>
          <p className="mt-2 max-w-xl text-sm text-neutral-400">
            Stay ahead of your Better Auth integration with real-time metrics, adoption insights, and actionable tasks for your team.
          </p>
          <div className="mt-6 flex gap-2 overflow-x-auto lg:hidden">
            {mobileNavigation.map((item) => (
              <button
                key={`${item.section}-${item.label}`}
                type="button"
                className={`whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  item.active
                    ? 'border-white/15 bg-white/10 text-white'
                    : 'border-white/10 bg-transparent text-neutral-300 hover:border-white/20 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-white/20 hover:bg-white/10">
            Download weekly report
          </button>
          <button className="inline-flex items-center justify-center rounded-xl bg-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-500/30 transition hover:bg-violet-400">
            Create automation
          </button>
          <div className="sm:hidden">
            <ProfileMenu name={user.name} email={user.email} avatarLabel={user.avatarLabel} menuItems={menuItems} />
          </div>
        </div>
      </div>
    </div>
  )
}
