import { Member } from './types'

type NewMembersCardProps = {
  members: Member[]
}

export function NewMembersCard({ members }: NewMembersCardProps) {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5/40 p-6 backdrop-blur">
      <h2 className="text-lg font-semibold">Fresh people</h2>
      <p className="mt-1 text-xs text-neutral-400">Recent invites adopting your Better Auth stack</p>
      <ul className="mt-6 space-y-4">
        {members.map((member) => (
          <li key={member.email} className="rounded-2xl border border-white/5 bg-neutral-900/40 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">{member.name}</p>
                <p className="text-xs text-neutral-400">{member.email}</p>
              </div>
              <span className="text-xs text-neutral-500">{member.since}</span>
            </div>
            <p className="mt-3 text-xs text-neutral-400">{member.role}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
