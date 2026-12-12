import { BellRing, X } from 'lucide-react'
import type { DeliveryMode } from '@/components/tracking/live-tracking'

export function ArrivalNotification({ mode, onDismiss }: { mode: DeliveryMode; onDismiss: () => void }) {
  return (
    <div className="fixed right-6 top-20 z-[2000] w-full max-w-sm">
      <div
        role="status"
        aria-live="polite"
        className="flex items-start gap-3 rounded-2xl bg-foreground p-4 text-background shadow-2xl animate-in fade-in slide-in-from-top-8 duration-500"
      >
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <BellRing className="size-5" aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-xs font-semibold opacity-70">Swiggy Campus &middot; now</span>
          <p className="text-base font-extrabold leading-snug">Food Arrived at Locker!</p>
          <p className="text-sm leading-relaxed opacity-80 text-pretty">
            {mode === 'pickup'
              ? 'Your order is in Heated Locker #4 at the A.V.V. Transit Hub. OTP: 4592.'
              : 'Your order reached the A.V.V. Transit Hub. Raju is bringing it to your room.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="flex size-8 shrink-0 items-center justify-center rounded-full opacity-70 transition-opacity hover:opacity-100"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
