'use client'

import { useSyncExternalStore } from 'react'

// Demo-only shared state: the storefront and admin dashboard sync through browser storage
// so a +1 on one screen (or another tab) is reflected instantly on the other.
const STORAGE_KEY = 'campus-batch-orders'
const listeners = new Set<() => void>()

function readOrders(): number {
  if (typeof window === 'undefined') return 0
  const value = Number(window.localStorage.getItem(STORAGE_KEY))
  return Number.isInteger(value) && value > 0 ? value : 0
}

function writeOrders(value: number) {
  window.localStorage.setItem(STORAGE_KEY, String(Math.max(0, Math.floor(value))))
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener()
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

export function useBatchOrders(): number {
  return useSyncExternalStore(subscribe, readOrders, () => 0)
}

export function addBatchOrder() {
  writeOrders(readOrders() + 1)
}

export function resetBatchOrders() {
  writeOrders(0)
}
