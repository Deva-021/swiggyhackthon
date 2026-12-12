import { Building2, MapPin } from 'lucide-react'
import { INITIAL_FEE } from '@/lib/pricing'
import { journeyState } from '@/lib/route'

const AVERAGE_SPEED_KMPH = 54

type RouteSummaryProps = { progress: number; feePaid: number | null; withRunner: boolean }

export function RouteSummary({ progress, feePaid, withRunner }: RouteSummaryProps) {
  const { remainingKm, totalKm } = journeyState(withRunner, progress)
  const etaMinutes = Math.ceil((remainingKm / AVERAGE_SPEED_KMPH) * 60)

  return (
    <section aria-label="Route summary" className="rounded-3xl border border-border bg-card p-5">
      <ol className="flex flex-col gap-3">
        <li className="flex items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary">
            <MapPin className="size-4 text-foreground" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">From</span>
            <span className="text-sm font-bold text-foreground">A.V.V. Transit Hub → Chennai City Restaurants</span>
          </div>
        </li>
        <li className="flex items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Building2 className="size-4" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">To</span>
            <span className="text-sm font-bold text-foreground">{withRunner ? "A.V.V. Transit Hub → Student's Hostel Room" : 'A.V.V. Transit Hub'} ({totalKm} km)</span>
          </div>
        </li>
      </ol>

      <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-border pt-4">
        <Stat label="Remaining" value={`${remainingKm.toFixed(1)} km`} />
        <Stat label="ETA" value={etaMinutes > 0 ? `${etaMinutes} min` : 'Arrived'} />
        <Stat label="Fee paid" value={feePaid !== null ? `₹${feePaid}` : `₹${INITIAL_FEE}`} />
      </dl>
    </section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <dt className="text-xs font-semibold text-muted-foreground">{label}</dt>
      <dd className="text-lg font-extrabold tabular-nums text-foreground">{value}</dd>
    </div>
  )
}
