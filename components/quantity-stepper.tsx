import { Minus, Plus } from 'lucide-react'

type QuantityStepperProps = {
  label: string
  quantity: number
  onChange: (quantity: number) => void
}

export function QuantityStepper({ label, quantity, onChange }: QuantityStepperProps) {
  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={() => onChange(1)}
        aria-label={`Add ${label}`}
        className="w-20 shrink-0 rounded-lg border border-border bg-background py-1.5 text-sm font-extrabold uppercase text-rating shadow-sm transition-colors hover:bg-secondary"
      >
        Add
      </button>
    )
  }

  return (
    <div
      role="group"
      aria-label={`Quantity for ${label}`}
      className="flex w-20 shrink-0 items-center justify-between rounded-lg border border-border bg-background px-1 py-1 shadow-sm"
    >
      <button
        type="button"
        onClick={() => onChange(quantity - 1)}
        aria-label={`Remove one ${label}`}
        className="flex size-6 items-center justify-center rounded-md text-rating hover:bg-secondary"
      >
        <Minus className="size-3.5" strokeWidth={3} aria-hidden="true" />
      </button>
      <span className="text-sm font-extrabold tabular-nums text-rating" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= 10}
        aria-label={`Add one more ${label}`}
        className="flex size-6 items-center justify-center rounded-md text-rating hover:bg-secondary disabled:opacity-40"
      >
        <Plus className="size-3.5" strokeWidth={3} aria-hidden="true" />
      </button>
    </div>
  )
}
