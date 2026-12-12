'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, GraduationCap, ShieldCheck, Thermometer, Clock } from 'lucide-react'
import { HubCodeModal } from '@/components/login/hub-code-modal'

export function LoginScreen({ openHubPrompt }: { openHubPrompt: boolean }) {
  const [isHubPromptOpen, setIsHubPromptOpen] = useState(openHubPrompt)

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-between gap-10 px-6 pb-8 pt-12">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-xl font-extrabold text-primary-foreground shadow-md">
              S
            </span>
            <div className="flex flex-col">
              <span className="text-lg font-extrabold leading-tight text-foreground">Swiggy Campus</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                A.V.V. Chennai Transit Hub
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="text-balance text-3xl font-extrabold leading-tight text-foreground">
              Hot lunch from the city, batched to your campus.
            </h1>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Pre-order before cut-off, then collect from a heated locker or get it delivered to your hostel room.
            </p>
          </div>

          <ul className="flex flex-col gap-3 rounded-3xl bg-accent p-5">
            <li className="flex items-center gap-3 text-sm font-semibold text-foreground">
              <Clock className="size-5 shrink-0 text-primary" aria-hidden="true" />
              One scheduled van per meal slot
            </li>
            <li className="flex items-center gap-3 text-sm font-semibold text-foreground">
              <Thermometer className="size-5 shrink-0 text-primary" aria-hidden="true" />
              Held at 65°C in heated lockers
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href="/store"
            className="flex items-center gap-4 rounded-2xl bg-primary px-5 py-4 text-primary-foreground shadow-md transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <GraduationCap className="size-6 shrink-0" aria-hidden="true" />
            <span className="flex flex-1 flex-col">
              <span className="text-base font-extrabold">Login as Student</span>
              <span className="text-xs font-medium opacity-90">Browse today&apos;s lunch batch</span>
            </span>
            <ChevronRight className="size-5 shrink-0" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setIsHubPromptOpen(true)}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4 text-left text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ShieldCheck className="size-6 shrink-0 text-primary" aria-hidden="true" />
            <span className="flex flex-1 flex-col">
              <span className="text-base font-extrabold">Login as Hub Manager</span>
              <span className="text-xs font-medium text-muted-foreground">Requires hub security code</span>
            </span>
            <ChevronRight className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
          </button>

          <p className="pt-2 text-center text-xs text-muted-foreground">Demo build · No student password required</p>
        </div>
      </main>

      {isHubPromptOpen ? <HubCodeModal onClose={() => setIsHubPromptOpen(false)} /> : null}
    </div>
  )
}
