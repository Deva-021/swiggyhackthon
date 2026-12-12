'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { TrackingHeader } from '@/components/tracking/tracking-header'
import { TrackingMap } from '@/components/tracking/tracking-map'
import { TrackingTimeline, type TimelineStep } from '@/components/tracking/tracking-timeline'
import { TemperatureCard } from '@/components/tracking/temperature-card'
import { ArrivalNotification } from '@/components/tracking/arrival-notification'
import { TrackingOutcome } from '@/components/tracking/tracking-outcome'
import { RouteSummary } from '@/components/tracking/route-summary'
import type { DeliveryOption } from '@/lib/restaurants'

export type TrackingPhase = 'idle' | 'transit' | 'arrived' | 'complete'
export type DeliveryMode = DeliveryOption['id']

const DRIVE_DURATION_MS = 16000
const COMPLETE_DELAY_MS = 3500

type LiveTrackingProps = { mode: DeliveryMode; hubName: string; feePaid: number | null }

export function LiveTracking({ mode, hubName, feePaid }: LiveTrackingProps) {
  const [phase, setPhase] = useState<TrackingPhase>('idle')
  const [progress, setProgress] = useState(0)
  const [showNotification, setShowNotification] = useState(false)
  const frameRef = useRef<number | null>(null)

  useEffect(() => () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
  }, [])

  useEffect(() => {
    if (phase !== 'arrived') return
    const complete = setTimeout(() => setPhase('complete'), COMPLETE_DELAY_MS)
    return () => clearTimeout(complete)
  }, [phase])

  useEffect(() => {
    if (!showNotification) return
    const hide = setTimeout(() => setShowNotification(false), 7000)
    return () => clearTimeout(hide)
  }, [showNotification])

  const simulate = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current)
    setShowNotification(false)
    setProgress(0)
    setPhase('transit')
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min((now - start) / DRIVE_DURATION_MS, 1)
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      setProgress(eased)
      if (t < 1) {
        frameRef.current = requestAnimationFrame(tick)
      } else {
        frameRef.current = null
        setPhase('arrived')
        setShowNotification(true)
      }
    }
    frameRef.current = requestAnimationFrame(tick)
  }

  const isPickup = mode === 'pickup'
  const arrived = phase === 'arrived' || phase === 'complete'

  return (
    <div className="flex h-dvh flex-col bg-background">
      {showNotification && <ArrivalNotification mode={mode} onDismiss={() => setShowNotification(false)} />}
      <TrackingHeader subtitle={`${isPickup ? 'Hub Pickup' : 'Hostel Delivery'} · ${hubName}`} />

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[3fr_2fr]">
        <div className="h-[60dvh] lg:h-full">
          <TrackingMap phase={phase} progress={progress} onSimulate={simulate} withRunner={!isPickup} />
        </div>

        <aside className="flex min-h-0 flex-col border-l border-border bg-secondary">
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
            {phase === 'complete' && <TrackingOutcome mode={mode} />}
            <RouteSummary progress={progress} feePaid={feePaid} withRunner={!isPickup} />
            <TrackingTimeline steps={buildSteps(phase, mode)} />
            <TemperatureCard phase={phase} mode={mode} />
          </div>

          <div className="border-t border-border bg-background p-4">
            {!arrived ? (
              <p className="flex w-full items-center justify-center gap-2 rounded-2xl bg-muted px-5 py-4 text-base font-extrabold text-muted-foreground">
                <span className="size-2 animate-pulse rounded-full bg-primary" aria-hidden="true" />
                {phase === 'idle' ? 'Press "Simulate Van Movement" to dispatch' : 'Waiting for arrival...'}
              </p>
            ) : isPickup ? (
              <Link
                href="/pickup"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-base font-extrabold text-primary-foreground shadow-md transition-opacity hover:opacity-95"
              >
                View Locker Pickup Details
                <ChevronRight className="size-5" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/store"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-foreground px-5 py-4 text-base font-extrabold text-background transition-opacity hover:opacity-95"
              >
                Back to Restaurants
              </Link>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

function buildSteps(phase: TrackingPhase, mode: DeliveryMode): TimelineStep[] {
  const moving = phase !== 'idle'
  const arrived = phase === 'arrived' || phase === 'complete'
  const complete = phase === 'complete'
  const finalStep: TimelineStep =
    mode === 'pickup'
      ? {
          title: 'Ready for Pickup at Locker #4',
          time: '1:00 PM',
          detail: complete ? 'Use OTP 4592 at the hub' : 'Collect from the heated locker',
          status: complete ? 'done' : arrived ? 'active' : 'upcoming',
        }
      : {
          title: 'Handed to Local Runner (Raju)',
          time: '1:00 PM',
          detail: complete ? 'Delivering to your room now' : 'Runner takes it to your hostel',
          status: arrived ? 'active' : 'upcoming',
        }

  return [
    {
      title: 'Van dispatched from A.V.V. Transit Hub',
      time: '11:15 AM',
      detail: 'Heading to Chennai City Restaurants to collect the batch',
      status: moving ? 'done' : 'active',
    },
    {
      title: 'Loaded at Chennai City Restaurants · In Transit',
      time: arrived ? '12:40 PM' : moving ? 'Now' : undefined,
      detail: 'All batch orders sealed in heated boxes, returning to campus',
      status: arrived ? 'done' : moving ? 'active' : 'upcoming',
    },
    {
      title: 'Arrived at Transit Hub',
      time: '12:45 PM',
      detail: 'Transferred into heated lockers',
      status: arrived ? 'done' : 'upcoming',
    },
    finalStep,
  ]
}
