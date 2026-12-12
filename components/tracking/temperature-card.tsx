import { Flame, Thermometer } from 'lucide-react'
import type { DeliveryMode, TrackingPhase } from '@/components/tracking/live-tracking'

function getCopy(phase: TrackingPhase, mode: DeliveryMode) {
  if (phase === 'idle' || phase === 'transit') {
    return { title: 'Food Temp: 65°C (In Transit Van)', subtitle: 'Convection Heating Active in Transit Van.' }
  }
  if (phase === 'complete' && mode === 'hostel') {
    return { title: 'Food Temp: 64°C - In Insulated Runner Bag', subtitle: 'Kept hot all the way to your room.' }
  }
  return {
    title: 'Food Temp: 65°C - Transferred to Heated Locker #4.',
    subtitle: 'Heated locker is holding your food at serving temperature.',
  }
}

export function TemperatureCard({ phase, mode }: { phase: TrackingPhase; mode: DeliveryMode }) {
  const { title, subtitle } = getCopy(phase, mode)
  return (
    <section
      aria-label="Food temperature"
      aria-live="polite"
      className="flex items-center gap-4 rounded-3xl bg-rating/10 p-5 ring-1 ring-rating/30"
    >
      <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-rating text-primary-foreground">
        <Thermometer className="size-8" aria-hidden="true" />
      </span>
      <div key={title} className="flex min-w-0 flex-col gap-1 animate-in fade-in duration-500">
        <span className="inline-flex w-fit items-center gap-1 rounded-full bg-rating px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-primary-foreground">
          <span className="size-1.5 animate-pulse rounded-full bg-primary-foreground" aria-hidden="true" />
          Live
        </span>
        <p className="text-lg font-extrabold leading-snug text-foreground text-pretty">{title}</p>
        <p className="flex items-center gap-1 text-sm leading-relaxed text-muted-foreground">
          <Flame className="size-4 shrink-0 text-rating" aria-hidden="true" />
          {subtitle}
        </p>
      </div>
    </section>
  )
}
