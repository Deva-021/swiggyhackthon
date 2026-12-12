import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { AdminSwitchButton } from '@/components/admin-switch-button'

export function TrackingHeader({ subtitle }: { subtitle: string }) {
  return (
    <header className="z-30 flex shrink-0 items-center gap-4 border-b border-border bg-background px-6 py-3">
      <Link
        href="/store"
        aria-label="Back to restaurants"
        className="flex size-10 shrink-0 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
      >
        <ArrowLeft className="size-5" aria-hidden="true" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <h1 className="truncate text-lg font-extrabold text-foreground">Order #101 - Live Tracking</h1>
        <p className="truncate text-xs font-medium text-muted-foreground">{subtitle}</p>
      </div>
      <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
        <Link href="/store" className="rounded-full px-3 py-2 text-sm font-bold text-muted-foreground hover:bg-secondary hover:text-foreground">
          Storefront
        </Link>
        <span className="rounded-full bg-accent px-3 py-2 text-sm font-bold text-accent-foreground" aria-current="page">
          Live Map
        </span>
        <Link href="/pickup" className="rounded-full px-3 py-2 text-sm font-bold text-muted-foreground hover:bg-secondary hover:text-foreground">
          Locker
        </Link>
      </nav>
      <AdminSwitchButton />
    </header>
  )
}
