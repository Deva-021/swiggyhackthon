'use client'

import { useState } from 'react'
import { BellRing, Check, Thermometer } from 'lucide-react'
import { lockers, type Locker } from '@/lib/hub-data'
import { cn } from '@/lib/utils'

function LockerCard({ locker, notified, onNotify }: { locker: Locker; notified: boolean; onNotify: () => void }) {
  const occupied = Boolean(locker.order)

  return (
    <li
      className={cn(
        'flex min-h-40 flex-col justify-between gap-3 rounded-xl border p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md',
        occupied ? 'border-rating/30 bg-rating/5 hover:border-rating/60' : 'border-border bg-secondary/50 hover:border-input',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-bold text-foreground">Locker {locker.id}</p>
        <span
          className={cn(
            'rounded-full px-2 py-0.5 text-[11px] font-bold',
            occupied ? 'bg-rating text-primary-foreground' : 'bg-input/60 text-muted-foreground',
          )}
        >
          {occupied ? 'Hot' : 'Empty'}
        </span>
      </div>

      {locker.order ? (
        <>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold text-foreground">Order {locker.order.id}</p>
            <p className="flex items-center gap-1 text-xs font-medium text-rating">
              <Thermometer className="size-3.5" aria-hidden="true" />
              Temp: {locker.order.temp}°C
            </p>
          </div>
          <button
            type="button"
            onClick={onNotify}
            disabled={notified}
            aria-label={notified ? `OTP sent for locker ${locker.id}` : `Notify student for locker ${locker.id}`}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
              notified
                ? 'bg-rating/10 text-rating'
                : 'bg-foreground text-background hover:bg-primary hover:text-primary-foreground',
            )}
          >
            {notified ? <Check className="size-3.5" aria-hidden="true" /> : <BellRing className="size-3.5" aria-hidden="true" />}
            {notified ? 'OTP Sent' : 'Notify Student'}
          </button>
        </>
      ) : (
        <p className="text-xs font-medium text-muted-foreground">Ready for next order</p>
      )}
    </li>
  )
}

export function LockerGrid() {
  const [notified, setNotified] = useState<Set<number>>(new Set())
  const occupiedCount = lockers.filter((l) => l.order).length

  return (
    <section aria-labelledby="lockers-title" className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 id="lockers-title" className="text-lg font-extrabold text-foreground">
            Smart Heated Lockers (Pickup Orders)
          </h2>
          <p className="text-sm text-muted-foreground">
            {occupiedCount} of {lockers.length} occupied &middot; Holding at 63-66°C
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-rating" aria-hidden="true" />
            Occupied
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-input" aria-hidden="true" />
            Empty
          </span>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {lockers.map((locker) => (
          <LockerCard
            key={locker.id}
            locker={locker}
            notified={notified.has(locker.id)}
            onNotify={() => setNotified((prev) => new Set(prev).add(locker.id))}
          />
        ))}
      </ul>
    </section>
  )
}
