'use client'

import dynamic from 'next/dynamic'
import { Navigation, Play, RotateCcw, Truck } from 'lucide-react'
import type { TrackingPhase } from '@/components/tracking/live-tracking'
import { journeyState } from '@/lib/route'

const RouteMap = dynamic(() => import('@/components/tracking/route-map'), {
  ssr: false,
  loading: () => (
    <div className="flex size-full items-center justify-center bg-secondary text-sm font-semibold text-muted-foreground">
      Loading live map...
    </div>
  ),
})

type TrackingMapProps = {
  phase: TrackingPhase
  progress: number
  onSimulate: () => void
  withRunner: boolean
}

export function TrackingMap({ phase, progress, onSimulate, withRunner }: TrackingMapProps) {
  const { leg, remainingKm } = journeyState(withRunner, progress)
  const status =
    phase === 'idle'
      ? 'Van ready at A.V.V. Transit Hub · Hub → Chennai City Restaurants → Hub'
      : phase === 'transit'
        ? leg === 'outbound'
          ? 'Van heading to Chennai City Restaurants for pickup'
          : leg === 'return'
            ? `Van returning to A.V.V. Transit Hub · ${remainingKm.toFixed(1)} km left`
            : `Local runner on scooter to your hostel room · ${remainingKm.toFixed(1)} km left`
        : withRunner
          ? "Runner has reached the Student's Hostel Room"
          : 'Van has arrived at A.V.V. Transit Hub'

  return (
    <section aria-label="Live route map" className="relative isolate size-full overflow-hidden bg-secondary">
      <RouteMap progress={progress} moving={phase === 'transit'} withRunner={withRunner} />

      <div className="pointer-events-none absolute inset-x-4 top-4 z-[1000] flex justify-center">
        <p
          role="status"
          className="flex items-center gap-2 rounded-full bg-background px-4 py-2 text-sm font-bold text-foreground shadow-lg"
        >
          <Navigation className="size-4 shrink-0 fill-primary text-primary" aria-hidden="true" />
          {status}
        </p>
      </div>

      <div className="absolute inset-x-4 bottom-8 z-[1000] flex justify-center">
        <button
          type="button"
          onClick={onSimulate}
          disabled={phase === 'transit'}
          className="flex items-center gap-3 rounded-2xl bg-primary px-7 py-4 text-lg font-extrabold text-primary-foreground shadow-xl shadow-primary/40 ring-4 ring-background transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-progress disabled:hover:scale-100"
        >
          {phase === 'transit' ? (
            <>
              <Truck className="size-6 animate-pulse" aria-hidden="true" />
              {leg === 'runner' ? 'Runner en route...' : 'Van en route...'} {Math.round(progress * 100)}%
            </>
          ) : phase === 'idle' ? (
            <>
              <Play className="size-6 fill-primary-foreground" aria-hidden="true" />
              Simulate Van Movement
            </>
          ) : (
            <>
              <RotateCcw className="size-6" aria-hidden="true" />
              Replay Van Movement
            </>
          )}
        </button>
      </div>
    </section>
  )
}
