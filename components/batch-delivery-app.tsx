'use client'

import { useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import { AppHeader } from '@/components/app-header'
import { DeliveryLocationForm } from '@/components/delivery-location-form'
import { RestaurantCard } from '@/components/restaurant-card'
import { CartSidebar } from '@/components/sticky-cart'
import { getHub, hubs, restaurants, type DeliveryOption } from '@/lib/restaurants'
import { useBatchOrders } from '@/lib/batch-store'
import { useBatchWindow } from '@/lib/batch-window'

export function BatchDeliveryApp() {
  const [cart, setCart] = useState<Record<string, number>>({ 'tp-chicken': 1, 'a2b-thali': 1 })
  const [delivery, setDelivery] = useState<DeliveryOption['id']>('pickup')
  const [address, setAddress] = useState('')
  const [hubId, setHubId] = useState(hubs[0].id)
  const [query, setQuery] = useState('')
  const batchOrders = useBatchOrders()
  const batchWindow = useBatchWindow()
  const batchOpen = batchWindow?.open ?? true

  const hub = getHub(hubId)

  const visibleRestaurants = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return restaurants
    return restaurants.filter(
      (r) =>
        r.name.toLowerCase().includes(term) ||
        r.cuisines.toLowerCase().includes(term) ||
        r.category.toLowerCase().includes(term),
    )
  }, [query])

  const setQuantity = (itemId: string, quantity: number) =>
    setCart((prev) => {
      const next = { ...prev }
      if (quantity <= 0) delete next[itemId]
      else next[itemId] = Math.min(quantity, 10)
      return next
    })

  return (
    <div className="min-h-dvh bg-secondary">
      <AppHeader hubName={hub.shortName} query={query} onQueryChange={setQuery} batchWindow={batchWindow} />
      <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 gap-6 px-6 py-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:px-10">
        <main className="flex min-w-0 flex-col gap-6">
          <DeliveryLocationForm address={address} onAddressChange={setAddress} hubId={hubId} onHubChange={setHubId} />

          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-extrabold text-foreground text-balance">
                Restaurants in today&apos;s lunch batch
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Pre-order now. Everything travels together in one heated van and lands at 1:00 PM.
              </p>
            </div>
            <p className="shrink-0 text-sm font-semibold text-muted-foreground" aria-live="polite">
              {visibleRestaurants.length} of {restaurants.length} restaurants
            </p>
          </div>

          {visibleRestaurants.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} cart={cart} onQuantityChange={setQuantity} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-input bg-card px-6 py-16 text-center">
              <SearchX className="size-8 text-muted-foreground" aria-hidden="true" />
              <p className="text-base font-bold text-foreground">No restaurants match &ldquo;{query}&rdquo;</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-sm font-bold text-primary hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </main>

        <CartSidebar
          cart={cart}
          onQuantityChange={setQuantity}
          selected={delivery}
          onSelect={setDelivery}
          hubId={hubId}
          hubName={hub.shortName}
          batchOrders={batchOrders}
          batchOpen={batchOpen}
        />
      </div>
    </div>
  )
}
