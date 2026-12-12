import { Check } from 'lucide-react'

export function PickupSuccess() {
  return (
    <section aria-label="Order ready" className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
      <span className="flex size-24 items-center justify-center rounded-full bg-rating/10">
        <span className="flex size-16 items-center justify-center rounded-full bg-rating text-primary-foreground shadow-lg shadow-rating/30">
          <Check className="size-9" strokeWidth={3} aria-hidden="true" />
        </span>
      </span>
      <p className="max-w-sm text-2xl font-extrabold leading-snug text-foreground text-balance">
        Your food is waiting in <span className="text-primary">Heated Locker #4</span> at the A.V.V. Transit Hub.
      </p>
    </section>
  )
}
