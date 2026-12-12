'use client'

import { useState } from 'react'
import { LockKeyhole, LockKeyholeOpen } from 'lucide-react'

export function PickupActions() {
  const [opened, setOpened] = useState(false)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3 md:items-start">
      <button
        type="button"
        onClick={() => setOpened(true)}
        disabled={opened}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-base font-extrabold text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:brightness-105 active:scale-[0.98] disabled:bg-rating disabled:shadow-rating/30"
      >
        {opened ? (
          <LockKeyholeOpen className="size-5" aria-hidden="true" />
        ) : (
          <LockKeyhole className="size-5" aria-hidden="true" />
        )}
        {opened ? 'Locker #4 Opened' : 'Open Locker #4'}
      </button>
      <p aria-live="polite" className="sr-only">
        {opened ? 'Locker 4 is now open. Please collect your food.' : ''}
      </p>
      <a
        href="tel:+910000000000"
        className="text-sm font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        Need help? Contact Hub Manager
      </a>
    </div>
  )
}
