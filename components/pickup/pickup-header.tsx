import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { AdminSwitchButton } from '@/components/admin-switch-button'

export function PickupHeader() {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-border bg-background px-6 py-3">
      <Link
        href="/tracking"
        aria-label="Back to live tracking"
        className="flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
      >
        <ArrowLeft className="size-5" aria-hidden="true" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <h1 className="truncate text-lg font-extrabold text-foreground">Pickup Ready</h1>
        <p className="truncate text-xs font-medium text-muted-foreground">Order #101 &middot; A.V.V. Transit Hub</p>
      </div>
      <AdminSwitchButton />
    </header>
  )
}
