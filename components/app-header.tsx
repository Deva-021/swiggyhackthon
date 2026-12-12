import Link from 'next/link'
import { Clock, MapPin, Search, X } from 'lucide-react'
import { AdminSwitchButton } from '@/components/admin-switch-button'
import { HUB_DISTANCE_KM } from '@/lib/pricing'
import { formatCountdown, type BatchWindow } from '@/lib/batch-window'

type AppHeaderProps = {
  hubName: string
  query: string
  onQueryChange: (value: string) => void
  batchWindow: BatchWindow | null
}

export function AppHeader({ hubName, query, onQueryChange, batchWindow }: AppHeaderProps) {
  return (
    <div className="sticky top-0 z-40 shadow-sm">
      <header className="bg-background">
        <div className="mx-auto flex w-full max-w-screen-2xl items-center gap-6 px-6 py-4 lg:px-10">
          <Link href="/store" className="flex shrink-0 items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-lg font-extrabold text-primary-foreground">
              S
            </span>
            <span className="hidden text-lg font-extrabold text-foreground md:inline">Swiggy Campus</span>
          </Link>

          <div className="hidden min-w-0 items-start gap-2 border-l border-border pl-6 lg:flex">
            <MapPin className="mt-0.5 size-5 shrink-0 fill-primary text-background" aria-hidden="true" strokeWidth={2.5} />
            <div className="flex min-w-0 flex-col">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Delivering to</span>
              <span className="truncate text-sm font-extrabold text-foreground">
                {hubName} ({HUB_DISTANCE_KM} km away)
              </span>
            </div>
          </div>

          <div role="search" className="flex min-w-0 flex-1 justify-center">
            <label htmlFor="restaurant-search" className="sr-only">
              Search restaurants
            </label>
            <div className="flex w-full max-w-2xl items-center gap-3 rounded-2xl border-2 border-border bg-secondary px-4 transition-colors focus-within:border-primary focus-within:bg-background">
              <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <input
                id="restaurant-search"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search for restaurants, biryani, burgers, meals..."
                className="h-12 w-full bg-transparent text-base font-medium text-foreground placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label="Clear search"
                  className="flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-border hover:text-foreground"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <AdminSwitchButton />
        </div>
      </header>

      <div className="bg-primary text-primary-foreground" role="status">
        <p className="mx-auto flex w-full max-w-screen-2xl items-center gap-2 px-6 py-2.5 text-sm font-bold lg:px-10">
          <Clock className="size-4 shrink-0" aria-hidden="true" />
          {batchWindow && !batchWindow.open ? (
            <span>Batch Window Closed. Normal delivery only.</span>
          ) : (
            <>
              <span>
                Order within{' '}
                <span className="underline decoration-2 underline-offset-2 tabular-nums">
                  {batchWindow ? formatCountdown(batchWindow.remainingMs) : '--:--:--'}
                </span>{' '}
                for 1:00 PM Lunch Delivery
              </span>
              <span className="hidden font-medium opacity-90 md:inline">
                &middot; Food is batched from the city and delivered hot to your campus hub.
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  )
}
