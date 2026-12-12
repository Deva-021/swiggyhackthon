import { Bike, KeyRound } from 'lucide-react'
import type { DeliveryMode } from '@/components/tracking/live-tracking'

export function TrackingOutcome({ mode }: { mode: DeliveryMode }) {
  if (mode === 'pickup') {
    return (
      <section
        aria-label="Pickup ready"
        className="flex items-center gap-4 rounded-3xl bg-accent p-4 ring-1 ring-primary/30 animate-in fade-in zoom-in-95 duration-500"
      >
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
          <KeyRound className="size-6" aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="text-base font-extrabold leading-snug text-foreground">Ready for Pickup at Locker #4</p>
          <p className="text-sm text-muted-foreground">Show this OTP at the hub</p>
        </div>
        <span className="shrink-0 rounded-xl bg-background px-3 py-2 font-mono text-xl font-extrabold tracking-widest text-foreground">
          4592
        </span>
      </section>
    )
  }

  return (
    <section
      aria-label="Out for room delivery"
      className="flex items-center gap-4 rounded-3xl bg-accent p-4 ring-1 ring-primary/30 animate-in fade-in zoom-in-95 duration-500"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
        <Bike className="size-6" aria-hidden="true" />
      </span>
      <p className="text-base font-extrabold leading-snug text-foreground text-pretty">
        Raju is delivering to your room
      </p>
    </section>
  )
}
