import { StatCard } from './types'

type StatCardGridProps = {
  cards: StatCard[]
}

export function StatCardGrid({ cards }: StatCardGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-3xl border border-white/5 bg-white/5/50 p-6 backdrop-blur transition hover:border-white/10 hover:bg-white/10"
        >
          <p className="text-xs uppercase tracking-wide text-neutral-300">{card.label}</p>
          <p className="mt-3 text-3xl font-semibold">{card.value}</p>
          <p
            className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-medium ${
              card.trendVariant === 'positive'
                ? 'bg-emerald-500/10 text-emerald-300'
                : card.trendVariant === 'negative'
                  ? 'bg-rose-500/10 text-rose-300'
                  : 'bg-neutral-500/10 text-neutral-300'
            }`}
          >
            {card.trendLabel}
          </p>
        </div>
      ))}
    </div>
  )
}
