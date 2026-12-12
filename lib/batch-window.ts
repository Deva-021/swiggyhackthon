'use client'

import { useSyncExternalStore } from 'react'

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000
const HOUR_MS = 60 * 60 * 1000
const CUTOFF_HOUR_IST = 11
const LUNCH_END_HOUR_IST = 14

export type BatchWindow = { open: boolean; remainingMs: number }

let demoDeadline: number | null | undefined

/** `?cutoffIn=<seconds>` starts a short demo countdown so the closed state can be tested at any time of day. */
function getDemoDeadline(): number | null {
  if (demoDeadline === undefined) {
    const seconds = Number(new URLSearchParams(window.location.search).get('cutoffIn'))
    demoDeadline = Number.isFinite(seconds) && seconds > 0 ? Date.now() + seconds * 1000 : null
  }
  return demoDeadline
}

/** Orders close at 11:00 AM IST for the 1:00 PM lunch batch. The window reopens for the next day after lunch (2:00 PM IST). */
export function getBatchWindow(now: number): BatchWindow {
  const demo = getDemoDeadline()
  if (demo !== null) return { open: demo > now, remainingMs: Math.max(0, demo - now) }

  const ist = new Date(now + IST_OFFSET_MS)
  const midnightIst = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) - IST_OFFSET_MS
  const cutoff = midnightIst + CUTOFF_HOUR_IST * HOUR_MS
  const lunchEnd = midnightIst + LUNCH_END_HOUR_IST * HOUR_MS

  if (now < cutoff) return { open: true, remainingMs: cutoff - now }
  if (now < lunchEnd) return { open: false, remainingMs: 0 }
  return { open: true, remainingMs: cutoff + 24 * HOUR_MS - now }
}

export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`
}

function subscribe(listener: () => void) {
  const id = window.setInterval(listener, 1000)
  return () => window.clearInterval(id)
}

const currentSecond = () => Math.floor(Date.now() / 1000)

/** Returns null during server render, then ticks every second on the client. */
export function useBatchWindow(): BatchWindow | null {
  const second = useSyncExternalStore(subscribe, currentSecond, () => null)
  return second === null ? null : getBatchWindow(second * 1000)
}
