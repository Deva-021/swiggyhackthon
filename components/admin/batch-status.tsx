'use client'

import { Clock, RotateCcw, Users } from 'lucide-react'
import { resetBatchOrders, useBatchOrders } from '@/lib/batch-store'
import { formatCountdown, useBatchWindow } from '@/lib/batch-window'
import { BATCH_THRESHOLD, batchDeliveryFee } from '@/lib/pricing'

export function BatchStatus() {
  const orders = useBatchOrders()
  const window = useBatchWindow()
  const fee = batchDeliveryFee(orders)
  const filled = Math.min(orders, BATCH_THRESHOLD)

  return (
    <section aria-labelledby="batch-status-title" className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="batch-status-title" className="text-lg font-extrabold text-foreground">
            Batch Status
          </h2>
          <p className="text-sm text-muted-foreground">Live count of students in today&apos;s 1:00 PM lunch batch.</p>
        </div>
        <button
          type="button"
          onClick={resetBatchOrders}
          className="flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex flex-col gap-1 rounded-xl bg-secondary p-4">
          <dt className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Users className="size-3.5" aria-hidden="true" />
            Total Orders in Batch
          </dt>
          <dd className="text-2xl font-extrabold tabular-nums text-foreground" aria-live="polite">
            {orders}
          </dd>
        </div>
        <div className="flex flex-col gap-1 rounded-xl bg-secondary p-4">
          <dt className="text-xs font-semibold text-muted-foreground">Current Delivery Fee</dt>
          <dd className="text-2xl font-extrabold tabular-nums text-primary">₹{fee}</dd>
        </div>
        <div className="flex flex-col gap-1 rounded-xl bg-secondary p-4">
          <dt className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Clock className="size-3.5" aria-hidden="true" />
            Order Window
          </dt>
          <dd className="text-2xl font-extrabold tabular-nums text-foreground">
            {window === null ? '--:--' : window.open ? formatCountdown(window.remainingMs) : 'Closed'}
          </dd>
        </div>
      </dl>

      <div className="flex flex-col gap-2">
        <div
          role="progressbar"
          aria-label="Batch fill"
          aria-valuemin={0}
          aria-valuemax={BATCH_THRESHOLD}
          aria-valuenow={filled}
          className="h-2 overflow-hidden rounded-full bg-secondary"
        >
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(filled / BATCH_THRESHOLD) * 100}%` }} />
        </div>
        <p className="text-xs font-semibold text-muted-foreground">
          {orders >= BATCH_THRESHOLD
            ? `Batch full · fee locked at ₹${fee}`
            : `${BATCH_THRESHOLD - orders} more orders to reach the ₹40 floor`}
        </p>
      </div>
    </section>
  )
}
