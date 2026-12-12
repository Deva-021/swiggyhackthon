import type { Metadata } from 'next'
import { LiveTracking } from '@/components/tracking/live-tracking'
import { getHub } from '@/lib/restaurants'
import { INITIAL_FEE, MINIMUM_FEE } from '@/lib/pricing'

export const metadata: Metadata = {
  title: 'Order #101 - Live Tracking | Campus Batch Delivery',
  description: 'Track your batched lunch order as it travels from Chennai City Center to the A.V.V. Transit Hub.',
}

export default async function TrackingPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; hub?: string; fee?: string }>
}) {
  const { mode, hub, fee } = await searchParams
  const parsedFee = Number(fee)
  const feePaid =
    Number.isInteger(parsedFee) && parsedFee >= MINIMUM_FEE && parsedFee <= INITIAL_FEE ? parsedFee : null

  return <LiveTracking mode={mode === 'hostel' ? 'hostel' : 'pickup'} hubName={getHub(hub).name} feePaid={feePaid} />
}
