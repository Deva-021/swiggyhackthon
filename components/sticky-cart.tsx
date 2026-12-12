'use client'

import { useCallback, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronRight, Plus, RotateCcw, Route, ShoppingBag, TrendingDown } from 'lucide-react'
import { QuantityStepper } from '@/components/quantity-stepper'
import { ShareBatchModal } from '@/components/share-batch-modal'
import {
  BATCH_THRESHOLD,
  HUB_DISTANCE_KM,
  INITIAL_FEE,
  MINIMUM_FEE,
  RATE_PER_KM,
  batchDeliveryFee,
} from '@/lib/pricing'
import { addBatchOrder, resetBatchOrders } from '@/lib/batch-store'
import { deliveryOptions, menuItemsById, type DeliveryOption } from '@/lib/restaurants'
import { cn } from '@/lib/utils'

type CartSidebarProps = {
  cart: Record<string, number>
  onQuantityChange: (itemId: string, quantity: number) => void
  selected: DeliveryOption['id']
  onSelect: (id: DeliveryOption['id']) => void
  hubId: string
  hubName: string
  batchOrders: number
  batchOpen: boolean
}

export function CartSidebar({
  cart,
  onQuantityChange,
  selected,
  onSelect,
  hubId,
  hubName,
  batchOrders,
  batchOpen,
}: CartSidebarProps) {
  const router = useRouter()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const closeShare = useCallback(() => setShareOpen(false), [])
  const lines = Object.entries(cart)
    .map(([id, qty]) => ({ item: menuItemsById[id], qty }))
    .filter((line) => line.item && line.qty > 0)

  const itemCount = lines.reduce((sum, l) => sum + l.qty, 0)
  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.qty, 0)
  const deliveryFee = batchOpen ? batchDeliveryFee(batchOrders) : INITIAL_FEE
  const surcharge = deliveryOptions.find((o) => o.id === selected)?.surcharge ?? 0
  const total = itemCount > 0 ? subtotal + deliveryFee + surcharge : 0
  const progress = Math.min(batchOrders / BATCH_THRESHOLD, 1) * 100
  const unlocked = batchOrders >= BATCH_THRESHOLD
  const savings = INITIAL_FEE - deliveryFee
  const trackingHref = `/tracking?mode=${selected}&hub=${hubId}&fee=${deliveryFee}&orders=${batchOrders}`

  const handleCheckout = () => {
    if (!batchOpen) {
      router.push(trackingHref)
      return
    }
    if (orderPlaced) {
      router.push(trackingHref)
      return
    }
    addBatchOrder()
    setOrderPlaced(true)
  }

  return (
    <aside
      aria-label="Cart and delivery options"
      className="flex flex-col gap-4 self-start rounded-3xl bg-card p-5 shadow-sm ring-1 ring-border lg:sticky lg:top-36 lg:max-h-[calc(100dvh-10rem)] lg:overflow-y-auto"
    >
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-foreground">
          <ShoppingBag className="size-5 text-primary" aria-hidden="true" />
          Your Batch Cart
        </h2>
        <span className="text-sm font-semibold text-muted-foreground">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </div>

      {lines.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {lines.map(({ item, qty }) => (
            <li key={item.id} className="flex items-center gap-3">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-bold text-foreground">{item.name}</span>
                <span className="text-xs text-muted-foreground">
                  {'₹'}
                  {item.price} &times; {qty} = {'₹'}
                  {item.price * qty}
                </span>
              </div>
              <QuantityStepper label={item.name} quantity={qty} onChange={(q) => onQuantityChange(item.id, q)} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl bg-secondary px-4 py-6 text-center text-sm leading-relaxed text-muted-foreground">
          Your cart is empty. Add dishes from any restaurant to join the batch.
        </p>
      )}

      <div className="flex items-center gap-3 rounded-2xl border border-border p-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-foreground">
          <Route className="size-5" aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="text-sm font-extrabold text-foreground">
            {hubName} ({HUB_DISTANCE_KM} km away)
          </span>
          <span className="text-xs text-muted-foreground">
            {'₹'}
            {RATE_PER_KM}/km solo &middot; floor {'₹'}
            {MINIMUM_FEE} when batched
          </span>
        </div>
      </div>

      {batchOpen && (
      <section aria-labelledby="batch-heading" className="flex flex-col gap-3 rounded-2xl bg-accent p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col">
            <h3 id="batch-heading" className="text-sm font-extrabold text-foreground">
              Batch delivery fee
            </h3>
            <span className="text-xs text-accent-foreground">
              {unlocked
                ? `Minimum fee unlocked · never below ₹${MINIMUM_FEE}`
                : `Drops to ₹${MINIMUM_FEE} at ${BATCH_THRESHOLD} orders`}
            </span>
          </div>
          <div className="flex flex-col items-end" aria-live="polite">
            <span
              key={deliveryFee}
              className="text-3xl font-extrabold leading-none tabular-nums text-primary animate-in fade-in zoom-in-90 duration-300"
            >
              {'₹'}
              {deliveryFee}
            </span>
            {savings > 0 && (
              <span className="text-xs font-semibold text-muted-foreground line-through">
                {'₹'}
                {INITIAL_FEE}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-1 flex-col gap-1.5">
            <div
              className="h-2.5 w-full overflow-hidden rounded-full bg-background"
              role="progressbar"
              aria-valuenow={Math.min(batchOrders, BATCH_THRESHOLD)}
              aria-valuemin={0}
              aria-valuemax={BATCH_THRESHOLD}
              aria-label="Orders in this batch"
            >
              <div
                className={cn('h-full rounded-full transition-all duration-500', unlocked ? 'bg-rating' : 'bg-primary')}
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs font-bold tabular-nums text-foreground">
              {Math.min(batchOrders, BATCH_THRESHOLD)}/{BATCH_THRESHOLD} orders
              {batchOrders > BATCH_THRESHOLD && ` (+${batchOrders - BATCH_THRESHOLD} extra)`}
            </span>
          </div>
          <button
            type="button"
            onClick={addBatchOrder}
            className="flex shrink-0 items-center gap-1 rounded-xl bg-primary px-3 py-2 text-sm font-extrabold text-primary-foreground shadow-sm transition-transform hover:brightness-105 active:scale-95"
          >
            <Plus className="size-4" strokeWidth={3} aria-hidden="true" />1 Order
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShareOpen(true)}
          aria-haspopup="dialog"
          className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-primary/40 bg-background px-3 py-2.5 text-sm font-extrabold text-primary transition-colors hover:border-primary"
        >
          {`🔗 Share with friends to unlock ₹${MINIMUM_FEE} delivery`}
        </button>

        <div className="flex items-center justify-between">
          {savings > 0 ? (
            <span className="flex items-center gap-1 text-xs font-bold text-rating">
              <TrendingDown className="size-3.5" aria-hidden="true" />
              You save {'₹'}
              {savings} by batching
            </span>
          ) : (
            <span className="text-xs text-muted-foreground">
              {HUB_DISTANCE_KM} km &times; {'₹'}
              {RATE_PER_KM} = {'₹'}
              {INITIAL_FEE}
            </span>
          )}
          {batchOrders > 0 && (
            <button
              type="button"
              onClick={() => {
                resetBatchOrders()
                setOrderPlaced(false)
              }}
              className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </section>
      )}

      <fieldset>
        <legend className="mb-2 text-sm font-extrabold text-foreground">Delivery option</legend>
        <div className="grid grid-cols-2 gap-2">
          {deliveryOptions.map((option) => {
            const isSelected = option.id === selected
            return (
              <label
                key={option.id}
                className={cn(
                  'flex cursor-pointer flex-col gap-1 rounded-2xl border-2 p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                  isSelected ? 'border-primary bg-accent' : 'border-border bg-background hover:border-input',
                )}
              >
                <span className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="delivery"
                    value={option.id}
                    checked={isSelected}
                    onChange={() => onSelect(option.id)}
                    className="size-4 accent-primary"
                  />
                  <span className="text-sm font-extrabold text-foreground">{option.label}</span>
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {option.surcharge > 0 ? `+₹${option.surcharge} · ` : 'Free · '}
                  {option.description}
                </span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <dl className="flex flex-col gap-1.5 border-t border-dashed border-input pt-4 text-sm">
        <BillRow label="Item total" value={subtotal} />
        <BillRow label={`Batch delivery (${HUB_DISTANCE_KM} km)`} value={deliveryFee} />
        {surcharge > 0 && <BillRow label="Hostel runner" value={surcharge} />}
        <div className="mt-1 flex items-center justify-between border-t border-border pt-2">
          <dt className="font-extrabold text-foreground">To pay</dt>
          <dd className="text-lg font-extrabold tabular-nums text-foreground">
            {'₹'}
            {total}
          </dd>
        </div>
      </dl>

      <button
        type="button"
        disabled={itemCount === 0}
        onClick={handleCheckout}
        className="flex w-full items-center justify-between rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-md transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="text-base font-extrabold">
          {!batchOpen
            ? `Proceed to Pay ₹${total}`
            : orderPlaced
              ? 'Order Placed · Track Live'
              : `Place Batch Order ₹${total}`}
        </span>
        <ChevronRight className="size-6" aria-hidden="true" />
      </button>
      {shareOpen && <ShareBatchModal ordersNeeded={Math.max(BATCH_THRESHOLD - batchOrders, 0)} onClose={closeShare} />}
    </aside>
  )
}

function BillRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold tabular-nums text-foreground">
        {'₹'}
        {value}
      </dd>
    </div>
  )
}
