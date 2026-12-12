export const HUB_DISTANCE_KM = 18
export const RATE_PER_KM = 15
export const BATCH_THRESHOLD = 10

export const INITIAL_FEE = HUB_DISTANCE_KM * RATE_PER_KM
export const MINIMUM_FEE = 40

/** Fee falls linearly from the solo fee to ₹40 as the batch fills to 10 orders, then stays locked at ₹40. */
export function batchDeliveryFee(orders: number): number {
  const filled = Math.min(Math.max(orders, 0), BATCH_THRESHOLD) / BATCH_THRESHOLD
  const fee = Math.round(INITIAL_FEE - (INITIAL_FEE - MINIMUM_FEE) * filled)
  return Math.max(MINIMUM_FEE, fee)
}
