import type { Metadata } from 'next'
import { PickupHeader } from '@/components/pickup/pickup-header'
import { PickupSuccess } from '@/components/pickup/pickup-success'
import { LockerAccessCard } from '@/components/pickup/locker-access-card'
import { PickupActions } from '@/components/pickup/pickup-actions'

export const metadata: Metadata = {
  title: 'Pickup Ready | Campus Batch Delivery',
  description: 'Your order is waiting in a heated locker at the A.V.V. Transit Hub. Scan the QR code or enter your OTP to collect it.',
}

export default function PickupPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-secondary">
      <PickupHeader />
      <main className="mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 items-center gap-10 px-6 py-10 md:grid-cols-2">
        <div className="flex flex-col items-center gap-8 md:items-start">
          <PickupSuccess />
          <PickupActions />
        </div>
        <LockerAccessCard />
      </main>
    </div>
  )
}
