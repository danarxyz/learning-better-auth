import { ActivityEvent } from './types'

type ActivityFeedCardProps = {
  events: ActivityEvent[]
}

export function ActivityFeedCard({ events }: ActivityFeedCardProps) {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5/40 p-6 backdrop-blur">
      <h2 className="text-lg font-semibold">Live activity</h2>
      <p className="mt-1 text-xs text-neutral-400">Recent highlights from your Better Auth workspace</p>
      <ul className="mt-6 space-y-4">
        {events.map((event) => (
          <li key={`${event.actor}-${event.time}`} className="flex items-start gap-3">
            <div className="mt-1 h-2 w-2 rounded-full bg-violet-400" aria-hidden />
            <div>
              <p className="text-sm text-neutral-200">
                <span className="font-semibold text-white">{event.actor}</span> {event.action}
              </p>
              <p className="mt-1 text-xs text-neutral-500">{event.time}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
