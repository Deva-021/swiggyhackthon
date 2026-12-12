import type { Metadata } from 'next'
import { AdminHeader } from '@/components/admin/admin-header'
import { IncomingVanBanner } from '@/components/admin/incoming-van-banner'
import { BatchStatus } from '@/components/admin/batch-status'
import { LockerGrid } from '@/components/admin/locker-grid'
import { DoorstepDispatch } from '@/components/admin/doorstep-dispatch'

export const metadata: Metadata = {
  title: 'Hub Admin - A.V.V. Chennai | Campus Batch Delivery',
  description: 'Manage heated lockers and dispatch local runners at the A.V.V. Chennai transit hub.',
}

export default function AdminPage() {
  return (
    <div className="min-h-dvh bg-background">
      <AdminHeader />
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 md:px-8">
        <IncomingVanBanner />
        <BatchStatus />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <LockerGrid />
          </div>
          <div className="lg:col-span-2">
            <DoorstepDispatch />
          </div>
        </div>
      </main>
    </div>
  )
}
