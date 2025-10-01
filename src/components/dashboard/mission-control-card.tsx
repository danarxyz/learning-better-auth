import { Initiative } from './types'

type MissionControlCardProps = {
  initiatives: Initiative[]
}

export function MissionControlCard({ initiatives }: MissionControlCardProps) {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5/40 p-6 backdrop-blur">
      <h2 className="text-lg font-semibold">Mission control</h2>
      <p className="mt-1 text-xs text-neutral-400">Critical initiatives moving Better Auth forward</p>
      <ul className="mt-6 space-y-4">
        {initiatives.map((item) => (
          <li key={item.title} className="rounded-2xl border border-white/5 bg-neutral-900/50 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-1 text-xs text-neutral-400">{item.description}</p>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-neutral-200">
                {item.status}
              </span>
            </div>
            <p className="mt-3 text-xs text-neutral-500">{item.eta}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
