import type { Metadata } from 'next'
import { BatchDeliveryApp } from '@/components/batch-delivery-app'

export const metadata: Metadata = {
  title: 'Storefront | Campus Batch Delivery',
  description: 'Pre-order lunch from city restaurants for batched delivery to your campus hub.',
}

export default function StorePage() {
  return <BatchDeliveryApp />
}
