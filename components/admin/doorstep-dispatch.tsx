'use client'

import { useState } from 'react'
import { Bike, Building2, Check, Send, UserRound } from 'lucide-react'
import { doorstepOrders, runners } from '@/lib/hub-data'
import { cn } from '@/lib/utils'

export function DoorstepDispatch() {
  const [selection, setSelection] = useState<Record<string, string>>(() =>
    Object.fromEntries(doorstepOrders.map((o) => [o.id, runners[0].name])),
  )
  const [assigned, setAssigned] = useState<Record<string, string>>({})

  const busyRunners = new Set<string>(['Raju', ...Object.values(assigned)])

  return (
    <section aria-labelledby="dispatch-title" className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div>
        <h2 id="dispatch-title" className="text-lg font-extrabold text-foreground">
          Pending Doorstep Deliveries
        </h2>
        <p className="text-sm text-muted-foreground">Paid ₹30 room delivery &middot; You dispatch a local runner to each student.</p>
      </div>

      <ul className="flex flex-col gap-3">
        {doorstepOrders.map((order) => {
          const assignedTo = assigned[order.id]
          const selectId = `runner-${order.id.slice(1)}`
          return (
            <li
              key={order.id}
              className={cn(
                'flex flex-col gap-3 rounded-xl border p-4 transition-colors',
                assignedTo ? 'border-rating/30 bg-rating/5' : 'border-border hover:border-input',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-sm font-bold text-foreground">
                    Order {order.id} <span className="font-semibold text-muted-foreground">- {order.student}</span>
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-foreground">
                    <Building2 className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                    {order.hostel}, Room {order.room}
                  </p>
                  <p className="text-sm text-muted-foreground">{order.items}</p>
                </div>
                <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold text-accent-foreground">
                  ₹30
                </span>
              </div>

              {assignedTo ? (
                <p className="flex items-center gap-2 rounded-lg bg-rating/10 px-3 py-2 text-sm font-semibold text-rating">
                  <Check className="size-4" aria-hidden="true" />
                  Hub Manager dispatched {assignedTo} to Room {order.room}
                </p>
              ) : (
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label htmlFor={selectId} className="sr-only">
                    Choose runner for order {order.id}
                  </label>
                  <select
                    id={selectId}
                    value={selection[order.id]}
                    onChange={(e) => setSelection((prev) => ({ ...prev, [order.id]: e.target.value }))}
                    className="h-10 rounded-lg border border-input bg-background px-3 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    {runners.map((r) => (
                      <option key={r.name} value={r.name}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setAssigned((prev) => ({ ...prev, [order.id]: selection[order.id] }))}
                    className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <Send className="size-4" aria-hidden="true" />
                    Assign to Local Runner ({selection[order.id]})
                  </button>
                </div>
              )}
            </li>
          )
        })}
      </ul>

      <div className="flex flex-col gap-3 border-t border-border pt-4">
        <h3 className="text-sm font-bold text-foreground">Active Runners</h3>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {runners.map((runner) => {
            const busy = busyRunners.has(runner.name)
            return (
              <li key={runner.name} className="flex items-center gap-3 rounded-xl border border-border p-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
                  {busy ? <Bike className="size-4" aria-hidden="true" /> : <UserRound className="size-4" aria-hidden="true" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">{runner.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{runner.phone}</p>
                </div>
                <span
                  className={cn(
                    'shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold',
                    busy ? 'bg-accent text-accent-foreground' : 'bg-rating/10 text-rating',
                  )}
                >
                  {busy ? 'On Delivery' : 'Available'}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
