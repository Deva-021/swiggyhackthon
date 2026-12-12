import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

type Status = 'done' | 'active' | 'upcoming'

export type TimelineStep = { title: string; time?: string; detail: string; status: Status }

export function TrackingTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <section aria-labelledby="timeline-heading" className="rounded-3xl border border-border bg-card p-4">
      <h2 id="timeline-heading" className="text-base font-extrabold text-foreground">
        Order status
      </h2>
      <ol className="mt-4 flex flex-col">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1
          return (
            <li
              key={step.title}
              className="flex gap-3"
              aria-current={step.status === 'active' ? 'step' : undefined}
            >
              <div className="flex flex-col items-center">
                <StepDot status={step.status} />
                {!isLast && (
                  <span
                    className={cn('w-0.5 flex-1', step.status === 'done' ? 'bg-rating' : 'bg-border')}
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className={cn('flex flex-1 items-start justify-between gap-3', !isLast && 'pb-5')}>
                <div className="flex flex-col">
                  <span
                    className={cn(
                      'text-sm font-bold',
                      step.status === 'upcoming' ? 'text-muted-foreground' : 'text-foreground',
                      step.status === 'active' && 'text-primary',
                    )}
                  >
                    {step.title}
                  </span>
                  <span className="text-xs leading-relaxed text-muted-foreground">{step.detail}</span>
                </div>
                {step.time && (
                  <span
                    className={cn(
                      'shrink-0 text-xs font-bold',
                      step.status === 'active' ? 'text-primary' : 'text-muted-foreground',
                    )}
                  >
                    {step.time}
                  </span>
                )}
              </div>
              <span className="sr-only">
                {step.status === 'done' ? 'Completed' : step.status === 'active' ? 'In progress' : 'Upcoming'}
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

function StepDot({ status }: { status: Status }) {
  if (status === 'done') {
    return (
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-rating text-primary-foreground">
        <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
      </span>
    )
  }
  if (status === 'active') {
    return (
      <span className="relative flex size-6 shrink-0 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-40" aria-hidden="true" />
        <span className="relative size-4 rounded-full border-4 border-accent bg-primary" aria-hidden="true" />
      </span>
    )
  }
  return (
    <span className="flex size-6 shrink-0 items-center justify-center">
      <span className="size-3 rounded-full bg-input" aria-hidden="true" />
    </span>
  )
}
