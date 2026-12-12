import { ChevronDown, Home, Warehouse } from 'lucide-react'
import { hubs } from '@/lib/restaurants'

type DeliveryLocationFormProps = {
  address: string
  onAddressChange: (value: string) => void
  hubId: string
  onHubChange: (value: string) => void
}

export function DeliveryLocationForm({ address, onAddressChange, hubId, onHubChange }: DeliveryLocationFormProps) {
  return (
    <section
      aria-label="Delivery location"
      className="grid grid-cols-1 gap-4 rounded-3xl border border-border bg-card p-5 md:grid-cols-2"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="delivery-address" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          Delivery address
        </label>
        <div className="flex items-center gap-2 rounded-2xl border border-input bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <Home className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <input
            id="delivery-address"
            type="text"
            value={address}
            onChange={(e) => onAddressChange(e.target.value)}
            placeholder="Hostel block and room number"
            autoComplete="street-address"
            className="h-11 w-full bg-transparent text-sm font-medium text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="transit-hub" className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
          Select Micro-Transit Hub
        </label>
        <div className="relative flex items-center gap-2 rounded-2xl border border-input bg-background px-3 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20">
          <Warehouse className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <select
            id="transit-hub"
            value={hubId}
            onChange={(e) => onHubChange(e.target.value)}
            className="h-11 w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm font-semibold text-foreground focus:outline-none"
          >
            {hubs.map((hub) => (
              <option key={hub.id} value={hub.id}>
                {hub.name}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 size-4 text-muted-foreground" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
