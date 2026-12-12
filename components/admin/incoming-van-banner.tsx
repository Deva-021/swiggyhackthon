import { Package, Truck } from 'lucide-react'

export function IncomingVanBanner() {
  return (
    <section
      aria-label="Incoming van status"
      className="flex flex-col gap-4 rounded-2xl bg-primary p-5 text-primary-foreground sm:flex-row sm:items-center sm:justify-between md:p-6"
    >
      <div className="flex items-center gap-4">
        <span className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-foreground/15">
          <Truck className="size-7" aria-hidden="true" />
          <span className="absolute -right-1 -top-1 flex size-3">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-foreground opacity-75" />
            <span className="relative inline-flex size-3 rounded-full bg-primary-foreground" />
          </span>
        </span>
        <div>
          <p className="text-xl font-extrabold leading-tight text-balance md:text-2xl">
            Incoming Van: 5 mins away. Carrying 35 orders.
          </p>
          <p className="mt-1 text-sm font-medium text-primary-foreground/85">
            Lunch batch from the city &middot; Prepare lockers and runners for unloading.
          </p>
        </div>
      </div>
      <div className="flex gap-2">
        <span className="flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1.5 text-sm font-semibold">
          <Package className="size-4" aria-hidden="true" />
          27 Pickup
        </span>
        <span className="flex items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1.5 text-sm font-semibold">
          8 Doorstep
        </span>
      </div>
    </section>
  )
}
