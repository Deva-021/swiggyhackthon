'use client'

import { useCallback, useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { HubCodeModal } from '@/components/login/hub-code-modal'

export function AdminSwitchButton() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="flex shrink-0 items-center gap-1.5 rounded-full bg-foreground px-3 py-2 text-xs font-bold text-background shadow-md transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <ShieldCheck className="size-4" aria-hidden="true" />
        Switch to Admin
      </button>
      {open && <HubCodeModal onClose={close} />}
    </>
  )
}
