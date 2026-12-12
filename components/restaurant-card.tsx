import Image from 'next/image'
import { Star, Timer } from 'lucide-react'
import { QuantityStepper } from '@/components/quantity-stepper'
import type { Restaurant } from '@/lib/restaurants'
import { cn } from '@/lib/utils'

type RestaurantCardProps = {
  restaurant: Restaurant
  cart: Record<string, number>
  onQuantityChange: (itemId: string, quantity: number) => void
}

export function RestaurantCard({ restaurant, cart, onQuantityChange }: RestaurantCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border">
      <div className="relative aspect-[16/9] bg-input">
        <Image
          src={restaurant.image || '/placeholder.svg'}
          alt={`${restaurant.category} from ${restaurant.name}`}
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-bold text-primary-foreground shadow-sm">
          <Timer className="size-3" aria-hidden="true" />
          1:00 PM Batch
        </span>
      </div>

      <div className="flex flex-col gap-1 border-b border-border p-4">
        <h2 className="text-lg font-extrabold leading-tight text-foreground text-balance">{restaurant.name}</h2>
        <p className="flex items-center gap-1.5 text-sm font-bold text-foreground">
          <span className="flex size-5 items-center justify-center rounded-full bg-rating">
            <Star className="size-3 fill-primary-foreground text-primary-foreground" aria-hidden="true" />
          </span>
          <span>{restaurant.rating}</span>
          <span className="font-medium text-muted-foreground">({restaurant.ratingCount})</span>
        </p>
        <p className="truncate text-sm text-muted-foreground">{restaurant.cuisines}</p>
      </div>

      <ul className="flex flex-col divide-y divide-border" aria-label={`${restaurant.name} menu`}>
        {restaurant.menu.map((item) => (
          <li key={item.id} className="flex items-center gap-3 px-4 py-3">
            <span
              className={cn(
                'flex size-4 shrink-0 items-center justify-center rounded-sm border-2',
                item.veg ? 'border-rating' : 'border-destructive',
              )}
            >
              <span className={cn('size-1.5 rounded-full', item.veg ? 'bg-rating' : 'bg-destructive')} />
              <span className="sr-only">{item.veg ? 'Vegetarian' : 'Non-vegetarian'}</span>
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="flex items-center gap-2">
                <span className="truncate text-sm font-bold text-foreground">{item.name}</span>
                {item.bestseller && (
                  <span className="shrink-0 rounded bg-accent px-1.5 py-0.5 text-[10px] font-bold uppercase text-accent-foreground">
                    Bestseller
                  </span>
                )}
              </span>
              <span className="truncate text-xs text-muted-foreground">{item.description}</span>
              <span className="text-sm font-semibold text-foreground">
                {'₹'}
                {item.price}
              </span>
            </div>
            <QuantityStepper
              label={item.name}
              quantity={cart[item.id] ?? 0}
              onChange={(q) => onQuantityChange(item.id, q)}
            />
          </li>
        ))}
      </ul>
    </article>
  )
}
