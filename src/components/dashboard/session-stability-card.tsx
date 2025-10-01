export function SessionStabilityCard() {
  return (
    <div className="rounded-3xl border border-white/5 bg-white/5/40 p-6 backdrop-blur xl:col-span-2">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Session stability</h2>
          <p className="mt-1 text-xs text-neutral-400">Latency & error rates across your active regions</p>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          Stable this week
        </span>
      </div>
      <div className="mt-8 h-48 rounded-2xl border border-dashed border-white/10 bg-neutral-900/60" aria-hidden>
        <div className="flex h-full items-center justify-center text-sm text-neutral-500">
          Chart placeholder — plug in your analytics component
        </div>
      </div>
    </div>
  )
}
