import Link from 'next/link'
import { ArrowLeft, LogOut, UserRound } from 'lucide-react'
import { logoutHub } from '@/app/actions/hub-auth'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function AdminHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-primary-foreground">
            S
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-base font-extrabold text-foreground md:text-lg">
              Swiggy Transit Hub - A.V.V. Chennai
            </h1>
            <p className="text-xs font-medium text-muted-foreground">Hub Manager Console</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground">
              <UserRound className="size-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold text-foreground">Admin</span>
          </div>
          <span className="flex size-9 items-center justify-center rounded-full bg-secondary text-foreground sm:hidden">
            <UserRound className="size-4" aria-label="Admin profile" />
          </span>
          <Link
            href="/store"
            className={cn(buttonVariants({ size: 'sm', variant: 'outline' }), 'hidden gap-2 rounded-lg font-semibold sm:flex')}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Switch to Student
          </Link>
          <form action={logoutHub}>
            <button type="submit" className={cn(buttonVariants({ size: 'sm' }), 'gap-2 rounded-lg font-semibold')}>
              <LogOut className="size-4" aria-hidden="true" />
              Logout
            </button>
          </form>
        </div>
      </div>
    </header>
  )
}
