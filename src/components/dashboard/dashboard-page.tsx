import { DashboardHeader } from './dashboard-header'
import { AppSidebar } from './dashboard-sidebar'
import {
  activityFeed,
  initiatives,
  navigationSections,
  newMembers,
  profileMenuItems,
  statCards,
} from './data'
import {
  ActivityEvent,
  DashboardUser,
  Initiative,
  Member,
  MobileNavigationItem,
  StatCard,
} from './types'
import { StatCardGrid } from './stat-card-grid'
import { SessionStabilityCard } from './session-stability-card'
import { MissionControlCard } from './mission-control-card'
import { ActivityFeedCard } from './activity-feed-card'
import { NewMembersCard } from './new-members-card'

const dashboardUser: DashboardUser = {
  name: 'Nadia Pratama',
  email: 'nadia.pratama@example.com',
  avatarLabel: 'NP',
}

const mobileNavigationItems: MobileNavigationItem[] = navigationSections.flatMap((section) =>
  section.items.map((item) => ({
    section: section.heading,
    ...item,
  })),
)

export function DashboardPage() {
  return (
    <main className="flex min-h-screen flex-col bg-neutral-950 text-neutral-50 lg:flex-row">
      <AppSidebar />

      <section className="flex flex-1 flex-col">
        <DashboardHeader
          user={dashboardUser}
          menuItems={profileMenuItems}
          mobileNavigation={mobileNavigationItems}
        />

        <DashboardContent
          stats={statCards}
          initiatives={initiatives}
          activities={activityFeed}
          members={newMembers}
        />
      </section>
    </main>
  )
}

type DashboardContentProps = {
  stats: StatCard[]
  initiatives: Initiative[]
  activities: ActivityEvent[]
  members: Member[]
}

function DashboardContent({ stats, initiatives, activities, members }: DashboardContentProps) {
  return (
    <div className="flex flex-1 flex-col gap-10 px-6 py-8 lg:px-10 lg:py-10">
      <StatCardGrid cards={stats} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <SessionStabilityCard />
        <MissionControlCard initiatives={initiatives} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ActivityFeedCard events={activities} />
        <NewMembersCard members={members} />
      </div>
    </div>
  )
}
